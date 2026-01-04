import fs from 'fs/promises'
import path from 'path'
import { ReportsView } from '@/components/dashboard/reports/reports-view'

// Force dynamic to ensure we see file updates
export const dynamic = 'force-dynamic'

async function getReports() {
    try {
        const filePath = path.join(process.cwd(), 'lib/dummy-data.json')
        const fileContent = await fs.readFile(filePath, 'utf-8')
        const data = JSON.parse(fileContent)
        return data.reports || []
    } catch (error) {
        console.error("Failed to load reports:", error)
        return []
    }
}

export default async function ReportsPage() {
    const reports = await getReports()

    return <ReportsView reports={reports} />
}
