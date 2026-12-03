import React from "react";
import ContactForm from "@/components/ContactForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { config } from "@/data/config";

function Page() {
  return (
    <section className="min-h-[85vh] pt-28 pb-20 px-4 mx-auto max-w-screen-md">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
          Contact Me
        </h1>
        <p className="text-sm text-muted-foreground">
          Have a project idea or want to collaborate? Reach out directly at{" "}
          <a
            href={`mailto:${config.email}`}
            className="underline underline-offset-4 hover:text-foreground"
          >
            {config.email}
          </a>
          .
        </p>
      </div>
      <Card className="bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Send a Message</CardTitle>
          <CardDescription>
            Fill out the form below and I&apos;ll get back to you soon.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ContactForm />
        </CardContent>
      </Card>
    </section>
  );
}

export default Page;
