import Foundation

final class SyncManager {
    private let patrolRepository = PatrolRepository()
    private let supabaseApi: SupabaseApi
    private let logger = Logger(subsystem: "com.pnp.geotracker", category: "SyncManager")
    private let batchSize = 100

    init(baseURL: String, anonKey: String) {
        self.supabaseApi = SupabaseApi(baseURL: baseURL, anonKey: anonKey)
    }

    func sync() async throws -> Int {
        logger.info("================================")
        logger.info("SYNC STARTED")

        let locations = try patrolRepository.getUnsyncedLocations()
        logger.debug("Pending locations = \(locations.count)")

        if locations.isEmpty {
            logger.info("No pending locations to upload")
            logger.info("SYNC FINISHED")
            return 0
        }

        logger.info("Uploading \(locations.count) locations to Supabase in batches of \(batchSize)...")

        var totalUploaded = 0
        let chunks = stride(from: 0, to: locations.count, by: batchSize).map {
            Array(locations[$0..<min($0 + batchSize, locations.count)])
        }

        for (index, chunk) in chunks.enumerated() {
            logger.debug("Uploading batch \(index + 1) of \(chunks.count) (\(chunk.count) locations)...")
            let success = try await supabaseApi.upload(locations: chunk)

            if success {
                try patrolRepository.markAsSynced(ids: chunk.map { $0.id })
                totalUploaded += chunk.count
                logger.info("Successfully uploaded and marked batch \(index + 1) (\(chunk.count) locations) as synced")
            } else {
                logger.error("Upload failed for batch \(index + 1); stopping sync cycle")
                break
            }
        }

        logger.info("SYNC FINISHED. Total uploaded: \(totalUploaded)/\(locations.count)")
        return totalUploaded
    }
}