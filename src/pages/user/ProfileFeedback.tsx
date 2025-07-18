import { Button } from "@/components/ui/button";
import { HelpCircle, Phone, MessageSquare, ChevronRight } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import  FeedbackForm  from "@/components/layout/profile/FeedbackForm";

export default function HelpSection() {
    return (
        <div className="p-6">
        <h1 className="text-black text-2xl font-bold mb-1">Help</h1>
        <p className="text-black text-sm font-normal mb-4">
            Have Questions Or Feedback For Us? We're listening.
        </p>

        <div className="flex flex-col space-y-3 max-w-xs ">
            <Button
            variant="outline"
            className="justify-between px-4 py-6 text-left w-full border-adminLayout-grey-300"
            >
            <div className="flex content-between gap-20 items-center space-x-2 font-base text-black font-normal">
                <div className="flex items-center space-x-2">
                    <HelpCircle className="w-5 h-5" />
                    <span>Visit The Help Center</span>
                </div>
                <span><ChevronRight className="w-4 h-4" /></span>
            </div>
            
            </Button>
            <Button
            variant="outline"
            className="justify-between px-4 py-6 text-left w-full border-adminLayout-grey-300"
            >
            <div className="flex content-between gap-36 items-center space-x-2 font-base text-black font-normal">
                <div className="flex items-center space-x-2">
                    <Phone className="w-5 h-5" />
                    <span>Call Easyset</span>
                </div>
                <span><ChevronRight className="w-4 h-4" /></span>
            </div>
            
            </Button>
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="outline" className="w-full justify-between px-4 py-6 border-adminLayout-grey-300">
                    <div className="flex content-between gap-20 items-center space-x-2 font-base text-black font-normal">
                        <div className="flex items-center space-x-2">
                            <HelpCircle className="w-5 h-5" />
                            <span>Visit The Help Center</span>
                        </div>
                        <span><ChevronRight className="w-4 h-4" /></span>
                    </div>
                    </Button>
                </DialogTrigger>
                <DialogContent
                    className="max-w-xl bg-transparent border-none shadow-none p-0"
                >
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <FeedbackForm />
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    </div>
  );
}
