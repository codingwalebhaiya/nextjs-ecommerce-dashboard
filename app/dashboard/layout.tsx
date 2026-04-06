import Sidebar from '@/components/layout/Sidebar'
import React from 'react'

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='flex h-screen '>
      <Sidebar />

      <main className='p-4 overflow-y-auto'>
        {children}
      </main>

    </div>
  )
}

export default DashboardLayout
