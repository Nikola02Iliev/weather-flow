import React from 'react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export default function LastMonthLineChart({weather}) {

  return (
    
        <ResponsiveContainer width='90%' height={300}>
            <LineChart 
                data={weather}
                margin={{ top: 0, right: 30, left: -30, bottom: 0 }}    
            >
                <XAxis dataKey='date' />
                <YAxis />
                <CartesianGrid strokeDasharray="3 3" />
                <Tooltip formatter={(value, name)=>{
                    if(name === 'maxTemp') return [`${value}°C`, 'Max Temp']
                    if(name === 'minTemp') return [`${value}°C`, 'Min Temp']
                }} />

                <Line type='natural' dataKey='maxTemp' stroke='red' fill='#ea9010' fillOpacity={1} />
                <Line type='natural' dataKey='minTemp' stroke='blue' fill='#37371f' fillOpacity={1}/>
            </LineChart>
        </ResponsiveContainer>
    
  )
}
