'use client'

import React from 'react'
import { Button } from './ui/button'
import { useSidebar } from './ui/sidebar';

const SidebarToggleButton = () => {
    
  const { toggleSidebar } = useSidebar();
  return (
    <Button variant="outline" onClick={toggleSidebar}>Custom Button</Button>
  )
}

export default SidebarToggleButton