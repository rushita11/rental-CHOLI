import { ACTION_BUTTON_VARIANTS } from '@/component/constant';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui';
import React from 'react'

export const ActionButton = ({ icon, action, className, tooltip, variant = "edit",disabled=false}) => {
  

  const variants = ACTION_BUTTON_VARIANTS
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={action}
            disabled={disabled}
            className={`rounded-md border p-2 transition ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${variants[variant]}`}
          >
            {icon}
          </button>
        </TooltipTrigger>

        <TooltipContent
          className=" bg-[#97002f] text-white shadow-lg">
          <p>{tooltip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
