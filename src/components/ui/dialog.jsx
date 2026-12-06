import * as D from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
export const Dialog=D.Root; export const DialogTitle=D.Title; export const DialogDescription=D.Description;
export function DialogContent({children}){return <D.Portal><D.Overlay className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm"/><D.Content onOpenAutoFocus={e=>{const capture=document.querySelector('.capture-area');if(capture){e.preventDefault();capture.focus()}}} className="dialog-content fixed left-1/2 top-1/2 z-50 w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 border border-[#414637] bg-[#1a1d17] p-7 shadow-2xl">{children}<D.Close className="absolute right-4 top-4 text-[#929888] hover:text-white" aria-label="閉じる"><X size={18}/></D.Close></D.Content></D.Portal>}
