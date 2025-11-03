import React from 'react'
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

export default function LastMonthBarChart({weather}) {

  return (
    
        <ResponsiveContainer width='90%' height={300}>
            <BarChart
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

                <Bar dataKey='maxTemp' fill='#ea9010' stroke='red' />
                <Bar dataKey='minTemp' fill='#37371f' stroke='blue' />
            </BarChart>
        </ResponsiveContainer>
    
  )
}
