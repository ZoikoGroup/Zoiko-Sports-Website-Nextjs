"use client";

import React from "react";
import { Check, Circle, Hourglass, Send } from "lucide-react";

interface WorkflowStep {
  stepLabel: string;
  title: string;
  description: string;
  cardClass: string;
}

interface DeliveryState {
  id: "sent" | "delivered" | "acknowledged" | "pending";
  label: string;
  scope: string;
  description: string;
  cardClass: string;
}

const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    stepLabel: "STEP 1",
    title: "Report",
    description: "Someone reports an issue, such as an equipment fault.",
    cardClass: "border-[#E6E2D8] bg-white",
  },
  {
    stepLabel: "STEP 2",
    title: "Request",
    description:
      "An authorized requester proposes a change, with old and new time, reason and impact.",
    cardClass: "border-[#D6E1F4] bg-[#E8EFFB]",
  },
  {
    stepLabel: "STEP 3",
    title: "Authorized approval",
    description:
      "A designated human approves or rejects, with role, source and timestamp.",
    cardClass: "border-[#EFE2B3] bg-[#FBF2CE]",
  },
  {
    stepLabel: "STEP 4",
    title: "Publish or update",
    description:
      "An authorized communications role shares the approved time with scoped recipients.",
    cardClass: "border-[#C7E5D4] bg-[#D1ECDD]",
  },
  {
    stepLabel: "STEP 5",
    title: "Record",
    description:
      "The decision, source and any later correction are kept as an attributable record.",
    cardClass: "border-[#DED8EC] bg-[#EAE6F4]",
  },
] as const;

const DELIVERY_STATES: readonly DeliveryState[] = [
  {
    id: "sent",
    label: "Sent",
    scope: "All scoped recipients",
    description:
      "The update left the sender. Nothing is claimed about receipt.",
    cardClass: "border-[#E6E2D8] bg-white",
  },
  {
    id: "delivered",
    label: "Delivered",
    scope: "Officials and clubs",
    description: "The notice reached the recipient. It may not have been read.",
    cardClass: "border-[#D6E1F4] bg-[#E8EFFB]",
  },
  {
    id: "acknowledged",
    label: "Acknowledged",
    scope: "Officials and clubs",
    description:
      "The recipient confirmed. This is a communication loop, not a safety certificate.",
    cardClass: "border-[#C7E5D4] bg-[#D1ECDD]",
  },
  {
    id: "pending",
    label: "Pending acknowledgment",
    scope: "Stewarding lead",
    description: "Still outstanding. Shown separately for each recipient.",
    cardClass: "border-[#EFE2B3] bg-[#FBF2CE]",
  },
] as const;

function renderStateIcon(id: DeliveryState["id"]) {
  switch (id) {
    case "sent":
      return <Circle className="h-3 w-3 stroke-[2.2] text-[#231C46]" />;
    case "delivered":
      return <Send className="h-3 w-3 stroke-[2.1] text-[#231C46]" />;
    case "acknowledged":
      return <Check className="h-3.5 w-3.5 stroke-[2.5] text-[#231C46]" />;
    case "pending":
      return <Hourglass className="h-3 w-3 stroke-[2.1] text-[#231C46]" />;
  }
}

export default function CompWorkflowStates() {
  return (
    <section className="w-full bg-[#F6F4EF] py-14 text-[#1E1A3B] antialiased sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        {/* Top Block: 5 Workflow Steps */}
        <div className="mb-8 max-w-[760px]">
          <h2 className="mb-3.5 text-[30px] leading-[1.14] font-bold tracking-[-0.02em] text-[#231C46] sm:text-[36px] lg:text-[40px]">
            A report is not a request. A request is not an approval.
          </h2>

          <p className="max-w-[700px] text-[13.5px] leading-[1.6] font-normal text-[#5B5E73] sm:text-[14px]">
            An equipment issue may trigger a request. Only an authorized person
            can approve a fixture change, and the page never shows an automatic
            approval.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.stepLabel}
              className={`flex min-h-[164px] flex-col justify-start rounded-[12px] border px-5 py-5 shadow-[0_1px_2px_rgba(30,26,59,0.02)] ${item.cardClass}`}
            >
              <div className="mb-2 text-[9.5px] font-semibold tracking-[0.12em] text-[#6D7080] uppercase">
                {item.stepLabel}
              </div>

              <h3 className="mb-2 text-[15px] leading-[1.3] font-bold tracking-[-0.01em] text-[#231C46]">
                {item.title}
              </h3>

              <p className="text-[12px] leading-[1.55] font-normal text-[#5B5E73]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Block: 4 Delivery States */}
        <div className="mt-11">
          <h3 className="mb-2 text-[20px] leading-[1.25] font-bold tracking-[-0.015em] text-[#231C46] sm:text-[22px]">
            Sent, delivered and acknowledged are three different things.
          </h3>

          <p className="mb-5 text-[13px] leading-[1.55] font-normal text-[#5B5E73]">
            Each recipient has their own state, labeled in words. Recipient
            scope is explained next to the status.
          </p>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_STATES.map((state) => (
              <div
                key={state.id}
                className={`flex min-h-[154px] flex-col justify-start rounded-[12px] border px-5 py-5 shadow-[0_1px_2px_rgba(30,26,59,0.02)] ${state.cardClass}`}
              >
                <div className="mb-1.5 flex items-center gap-1.5 text-[13px] leading-[1.35] font-bold text-[#231C46]">
                  {renderStateIcon(state.id)}
                  <span>{state.label}</span>
                </div>

                <div className="mb-2.5 text-[12px] leading-[1.35] font-bold text-[#231C46]">
                  {state.scope}
                </div>

                <p className="text-[12px] leading-[1.55] font-normal text-[#5B5E73]">
                  {state.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
