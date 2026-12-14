import { useState, useEffect } from 'react'
import { getDevices } from '../services/deviceService'
import { getAlerts } from '../services/alertService'
import { getWorkflows } from '../services/workflowService'
import { Cpu, Wifi, Workflow, AlertTriangle } from 'lucide-react'
import KpiCard from '../components/KpiCard'
import TemperatureChart from '../components/TemperatureChart'
import PressureChart from '../components/PressureChart'
import RecentAlerts from '../components/RecentAlerts'
import DeviceTable from '../components/DeviceTable'
import { kpiData } from '../data/dummyData'

function Dashboard() {
  const [kpi, setKpi] = useState(kpiData)

useEffect(() => {
  Promise.allSettled([getDevices(), getAlerts(), getWorkflows()]).then(
    ([d, a, w]) => {
      setKpi((prev) => {
        const next = { ...prev }

        if (d.status === 'fulfilled') {
          const list = d.value.data.data || []
          if (list.length > 0) {
            next.totalSensors = list.length
            next.activeSensors = list.filter((x) => x.status === 'Online').length
          }
        }

        if (a.status === 'fulfilled') {
          const list = a.value.data.data || []
          if (list.length > 0) {
            next.criticalAlerts = list.filter(
              (x) => x.severity === 'Critical' && x.status === 'Active'
            ).length
          }
        }

        if (w.status === 'fulfilled') {
          const list = w.value.data.data || []
          if (list.length > 0) next.activeRules = list.length
        }

        return next
      })
    }
  )
}, [])
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard title="Total Sensors" value={kpi.totalSensors} icon={Cpu} color="bg-cyan-500/20 text-cyan-400" />
        <KpiCard title="Active Sensors" value={kpi.activeSensors} icon={Wifi} color="bg-green-500/20 text-green-400" />
        <KpiCard title="Active Rules" value={kpi.activeRules} icon={Workflow} color="bg-purple-500/20 text-purple-400" />
        <KpiCard title="Critical Alerts" value={kpi.criticalAlerts} icon={AlertTriangle} color="bg-red-500/20 text-red-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TemperatureChart />
        <PressureChart />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-1"><RecentAlerts /></div>
        <div className="xl:col-span-2"><DeviceTable /></div>
      </div>
    </div>
  )
}

export default Dashboard