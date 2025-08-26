import { useMemo, type JSX } from 'react'

interface YearData {
    days: number
}

export interface Activity {
    _id: string
    userId: string
    date: string
    performancePercentage: number
}

interface ActivityGridProps {
    year?: number
    activityData?: Activity[]
}

const ActivityGrid = ({ year = new Date().getFullYear(), activityData = [] }: ActivityGridProps) => {

    const isLeapYear = (year: number) => (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)
    const days = isLeapYear(year) ? 366 : 365
    const firstDayOfYear = new Date(year, 0, 1).getDay()

    const yearData: YearData = { days }

    const getActivityColor = (percentage: number) => {
        if (!percentage || percentage <= 0) return 'bg-background3'
        if (percentage <= 25) return 'bg-primary opacity-20'
        if (percentage <= 50) return 'bg-primary opacity-50'
        if (percentage <= 75) return 'bg-primary opacity-80'
        return 'bg-primary opacity-100'
    }

    const getDateForIndex = (index: number) => {
        const date = new Date(year, 0, 1 + index)
        return date.toDateString()
    }

    const gridCells = useMemo(() => {
        const rows: (JSX.Element | null)[][] = Array.from({ length: 7 }, () => Array(53).fill(null))
        let dayIndex = 0

        for (let i = 0; i < firstDayOfYear; i++) {
            rows[i][0] = <div key={`empty-start-${i}`} className="w-full h-[13px] bg-transparent" />
        }

        for (let col = 0; col < 53; col++) {
            for (let row = 0; row < 7; row++) {
                if (col === 0 && row < firstDayOfYear) continue

                if (dayIndex < yearData.days) {
                    const currentDate = new Date(year, 0, 1 + dayIndex)
                    const activity = activityData.find(a => new Date(a.date).toDateString() === currentDate.toDateString())
                    const colorClass = activity ? getActivityColor(activity.performancePercentage) : 'bg-background3'

                    rows[row][col] = (
                        <div
                            key={`day-${dayIndex}`}
                            className={`w-full h-[13px] rounded-[2px] ${colorClass}`}
                            role="gridcell"
                            aria-label={`${activity?.performancePercentage ?? 0}% Activity on ${getDateForIndex(dayIndex)}`}
                            title={`${activity?.performancePercentage ?? 0}% Activity on ${getDateForIndex(dayIndex)}`}
                        />
                    )
                    dayIndex++
                } else {
                    rows[row][col] = <div key={`empty-${col}-${row}`} className="w-full h-[13px] bg-background3" />
                }
            }
        }

        return rows.flat()
    }, [firstDayOfYear, yearData.days, activityData])

    const gridConfig = {
        cellSize: '13px',
        gap: '6px',
        containerHeight: '200px',
    }

    return (
        <div className="w-full h-auto bg-background2 rounded-[16px] border border-stroke text-white p-4 gap-4 flex flex-col justify-start items-start">
            <p className="text-white text-[18px] font-semibold">Activities</p>
            <div className="w-full h-auto flex flex-row justify-start items-start" style={{ gap: gridConfig.gap }}>
                <div className="w-auto h-full flex flex-col justify-start items-start" style={{ gap: '4px' }}>
                    <p className="text-gray2 text-[10px] font-normal">Sun</p>
                    <p className="text-gray2 text-[10px] font-normal">Mon</p>
                    <p className="text-gray2 text-[10px] font-normal">Tue</p>
                    <p className="text-gray2 text-[10px] font-normal">Wed</p>
                    <p className="text-gray2 text-[10px] font-normal">Thu</p>
                    <p className="text-gray2 text-[10px] font-normal">Fri</p>
                    <p className="text-gray2 text-[10px] font-normal">Sat</p>
                </div>
                <div
                    className="w-full h-auto grid grid-cols-53 grid-rows-7"
                    style={{
                        gap: gridConfig.gap,
                        gridTemplateColumns: `repeat(53, ${gridConfig.cellSize})`,
                        gridTemplateRows: `repeat(7, ${gridConfig.cellSize})`,
                    }}
                >
                    {gridCells}
                </div>
            </div>
        </div>
    )
}

export default ActivityGrid
