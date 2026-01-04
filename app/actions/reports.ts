'use server'

import fs from 'fs/promises'
import path from 'path'
import { revalidatePath } from 'next/cache'

const DATA_FILE_PATH = path.join(process.cwd(), 'lib/dummy-data.json')

export async function createReport(formData: FormData) {
    try {
        const title = formData.get('title') as string || 'New Report'
        const type = formData.get('type') as string || 'PDF'
        const date = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })

        // Read existing data
        const fileContent = await fs.readFile(DATA_FILE_PATH, 'utf-8')
        const data = JSON.parse(fileContent)

        if (!data.reports) {
            data.reports = []
        }

        const newReport = {
            title,
            date,
            type
        }

        // Append new report locally
        // Prepend to show at top
        data.reports.unshift(newReport)

        // Write back to file
        await fs.writeFile(DATA_FILE_PATH, JSON.stringify(data, null, 4), 'utf-8')

        revalidatePath('/reports')
        return { success: true, message: 'Report created successfully' }
    } catch (error) {
        console.error('Failed to create report:', error)
        return { success: false, message: 'Failed to create report' }
    }
}
