import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is your typical project timeline?",
    answer: "Project timelines vary based on complexity and scope. A simple landing page might take 1-2 weeks, while a complex web application could take 2-3 months. I'll provide a detailed timeline estimate after our initial consultation and understanding of your requirements.",
  },
  {
    question: "How do you handle pricing?",
    answer: "I offer both fixed-price and hourly rate options depending on the project type. For well-defined projects, I prefer fixed pricing so you know exactly what to expect. For ongoing work or projects with evolving requirements, an hourly rate might be more suitable. I'm happy to discuss what works best for your situation.",
  },
  {
    question: "What platforms and technologies do you work with?",
    answer: "I specialize in modern web technologies including React, Next.js, TypeScript, Node.js, and various databases. For design, I use Figma. I can also work with existing tech stacks and am always learning new tools. Let me know your requirements and I'll let you know if I'm the right fit.",
  },
  {
    question: "Do you offer ongoing maintenance and support?",
    answer: "Yes! I offer maintenance packages that include regular updates, security patches, performance monitoring, and content updates. After launching your project, I can provide ongoing support to ensure everything runs smoothly. We can discuss maintenance options during our project planning.",
  },
  {
    question: "How does the project process work?",
    answer: "My process typically involves: 1) Discovery call to understand your needs, 2) Proposal with scope, timeline, and pricing, 3) Design phase with revisions, 4) Development with regular check-ins, 5) Testing and launch, 6) Post-launch support. Communication is key throughout, and I keep you updated at every stage.",
  },
  {
    question: "Can you work with my existing brand guidelines?",
    answer: "Absolutely! I love working within established brand systems. Just share your brand guidelines, assets, and any existing design files, and I'll ensure the final product is consistent with your brand identity. If you don't have brand guidelines yet, I can help create them.",
  },
  {
    question: "What if I need changes after the project is complete?",
    answer: "I include revision rounds in every project to ensure you're completely satisfied. After the project is complete, I offer a support period for any minor adjustments. For larger changes or new features, we can discuss adding them to the scope or starting a new project phase.",
  },
  {
    question: "Do you work with clients internationally?",
    answer: "Yes, I work with clients from around the world. Modern collaboration tools make remote work seamless. I'm flexible with meeting times to accommodate different time zones and use asynchronous communication methods when needed.",
  },
];

const FAQ = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="section-container section-padding">
        <div className="max-w-3xl animate-fade-in-up">
          <p className="text-primary font-medium mb-4">FAQ</p>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Got questions? I've compiled answers to the most common ones. 
            If you don't find what you're looking for, feel free to reach out.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section-container pb-20 lg:pb-32">
        <div className="max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4" defaultValue="item-0">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-xl px-6 data-[state=open]:bg-secondary/30 transition-colors animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <AccordionTrigger className="text-left text-lg font-medium hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container section-padding border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Still have questions?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            I'd love to hear from you. Let's schedule a call and discuss your project in detail.
          </p>
          <Button asChild variant="hero" size="xl">
            <Link to="/contact">
              Get in Touch
              <ArrowRight size={20} />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
