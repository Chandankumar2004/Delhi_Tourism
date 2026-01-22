"use client";
import React, { useState, useEffect } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

function ContactFormComponent() {
  const [state, handleSubmit, resetForm] = useForm("meeewbnl"); // User provided form ID, added resetForm
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [formKey, setFormKey] = useState(0); // State to force form re-render

  useEffect(() => {
    if (state.succeeded) {
      setShowSuccessDialog(true);
      const timer = setTimeout(() => {
        setShowSuccessDialog(false);
        resetForm(); // Reset the form after success and dialog closes
        setFormKey(prevKey => prevKey + 1); // Increment key to force form re-render
      }, 2000); // 2 seconds
      return () => clearTimeout(timer);
    }
  }, [state.succeeded, resetForm]);

  return (
    <>
      <form key={formKey} onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div className="space-y-2">
            <Label htmlFor="first-name">First Name</Label>
            <Input id="first-name" type="text" name="first-name" required />
            <ValidationError 
              prefix="First Name" 
              field="first-name"
              errors={state.errors}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="last-name">Last Name</Label>
            <Input id="last-name" type="text" name="last-name" required />
            <ValidationError 
              prefix="Last Name" 
              field="last-name"
              errors={state.errors}
            />
          </div>
        </div>
        <div className="space-y-2 mb-4">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email" 
            name="email"
            required
          />
          <ValidationError 
            prefix="Email" 
            field="email"
            errors={state.errors}
          />
        </div>
        <div className="space-y-2 mb-4">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            required
          />
          <ValidationError 
            prefix="Message" 
            field="message"
            errors={state.errors}
          />
        </div>
        <Button type="submit" disabled={state.submitting}>
          Submit
        </Button>
      </form>

      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Message Sent!</DialogTitle>
            <DialogDescription>
              Thank you for contacting us. We will get back to you shortly.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container">
        <div className="grid grid-cols-1 gap-12">
          <div className="mx-auto max-w-lg">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Contact Us</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Have questions or feedback? Fill out the form below to get in touch with us.
            </p>
            <ContactFormComponent />
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;