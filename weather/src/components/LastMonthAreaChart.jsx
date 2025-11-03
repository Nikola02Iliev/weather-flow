import React from 'react'
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip} from 'recharts'

export default function LastThreeMonthsAreaChart({weather}) {

  return (
    
        <ResponsiveContainer width='90%' height={300}>
            <AreaChart
                data={weather}
                margin={{ top: 0, right: 30, left: -30, bottom: 0 }}

            >
                <XAxis dataKey='date' />
                <YAxis />
                <CartesianGrid strokeDasharray="3 3" />
                <Tooltip formatter={(value, name)=>{
                  if (name === 'maxTemp') return [`${value}°C`, 'Max Temp.'];
                  if (name === 'minTemp') return [`${value}°C`, 'Min Temp.'];
                }}/>

                <Area type='linear' dataKey='maxTemp' stroke='red' fill='#ea9010' fillOpacity={0.7} />
                <Area type='linear' dataKey='minTemp' stroke='blue' fill='#37371f' fillOpacity={0.7} />
            </AreaChart>
        </ResponsiveContainer>
        
  )
}
