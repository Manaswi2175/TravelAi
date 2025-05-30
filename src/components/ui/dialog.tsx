import * as React from "react";
import { cn } from "@/lib/utils"; // Ensure you have utils for styling

const Dialog = ({ children, open, onOpenChange }) => {
  return (
    <div className={`dialog-overlay ${open ? "block" : "hidden"}`}>
      <div className="dialog-content">
        {children}
        
      </div>
    </div>
  );
};

const DialogTrigger = ({ children, onClick }) => (
  <button onClick={onClick} className="dialog-trigger">
    {children}
  </button>
);

const DialogContent = ({ children }) => <div className="dialog-box">{children}</div>;

const DialogHeader = ({ children }) => <div className="dialog-header">{children}</div>;

const DialogTitle = ({ children }) => <h2 className="dialog-title">{children}</h2>;

const DialogDescription = ({ children }) => <p className="dialog-description">{children}</p>;

export { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription };
