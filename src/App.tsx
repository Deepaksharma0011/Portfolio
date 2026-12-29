import { Toaster as Sonner } from "@/components/ui/sonner";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {lazy,Suspense} from "react";

const Chatbot = lazy(()=>import("@/components/Chatbot"));
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";


const App = () => (
    <>
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Suspense fallback={null}><Chatbot /></Suspense>
        </BrowserRouter>
    </>
);

export default App;
