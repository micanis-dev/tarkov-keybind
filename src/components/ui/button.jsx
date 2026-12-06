import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
const variants=cva('inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c1cb9b] disabled:pointer-events-none disabled:opacity-50',{variants:{variant:{default:'bg-[#c1cb9b] text-[#171b12] hover:bg-[#d2dbb2]',outline:'border border-[#383b33] bg-transparent text-[#cccfc4] hover:bg-[#292d24]',ghost:'text-[#969b8d] hover:bg-[#292d24] hover:text-white'},size:{default:'h-10 px-4 py-2',sm:'h-8 px-3',icon:'h-8 w-8'}},defaultVariants:{variant:'default',size:'default'}});
export const Button=React.forwardRef(({className,variant,size,asChild=false,...props},ref)=>{const Comp=asChild?Slot:'button';return <Comp ref={ref} className={twMerge(clsx(variants({variant,size,className})))} {...props}/>});
