import { Search } from 'lucide-react'
import React from 'react'

export const SearchInput = ({
    name,
    value,
    onChange,
    placeholder
}) => {
    return (
        <div className="relative w-full md:max-w-sm">
            <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
                name={name}
                value={value}
                onChange={onChange}
                type="text"
                placeholder={placeholder}
                className="h-10 w-full rounded-lg border border-[#ead6cb] focus:border-[#97002f] pl-10 pr-3 text-sm outline-none"
            />
        </div>
    )
}
