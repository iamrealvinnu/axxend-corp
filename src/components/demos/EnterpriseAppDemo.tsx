import { CheckCircle2, Layers } from 'lucide-react';
import { useState } from 'react';
import type { ProductDemoTemplate, ProductRecord } from '@/types/content';
import { cn } from '@/lib/utils';

interface EnterpriseAppDemoProps {
  template: ProductDemoTemplate;
  product: ProductRecord;
}

const TEMPLATE_WORKFLOWS: Record<
  Exclude<ProductDemoTemplate, 'healthneutron' | 'ivisit' | 'stratify'>,
  {
    header: string;
    stages: Array<{ label: string; actor: string; detail: string }>;
  }
> = {
  claims: {
    header: 'Claims Request & Audit Flow',
    stages: [
      {
        label: '01 Claim Submitted',
        actor: 'Staff Requester',
        detail: 'Receipt & category attached digitally',
      },
      {
        label: '02 Line Manager Review',
        actor: 'Department Approver',
        detail: 'Policy rules verified in real time',
      },
      {
        label: '03 Finance Audit Log',
        actor: 'Audit Trail',
        detail: 'Immutable approval timestamp recorded',
      },
    ],
  },
  'mail-to-sms': {
    header: 'Email Alert -> Instant SMS Relay',
    stages: [
      {
        label: '01 Email Detected',
        actor: 'Inbox Monitor',
        detail: 'Critical server threshold alert parsed',
      },
      {
        label: '02 Rule Matched',
        actor: 'Severity Parser',
        detail: 'On-call engineering group selected',
      },
      {
        label: '03 SMS Dispatched',
        actor: 'Mobile Gateway',
        detail: 'Delivered without requiring email access',
      },
    ],
  },
  'leave-management': {
    header: 'Leave Entitlement & Approval Flow',
    stages: [
      {
        label: '01 Balance Checked',
        actor: 'Entitlement Engine',
        detail: 'Real-time annual leave days verified',
      },
      {
        label: '02 Manager Approval',
        actor: 'Team Lead',
        detail: 'Conflict-free team coverage confirmed',
      },
      {
        label: '03 HR Dashboard Sync',
        actor: 'Audit & Export',
        detail: 'Logged for quarterly HR reporting',
      },
    ],
  },
  memo: {
    header: 'Collaborative Memo Approval Trail',
    stages: [
      {
        label: '01 Draft Created',
        actor: 'Author',
        detail: 'Structured memo template initialized',
      },
      {
        label: '02 Inline Commentary',
        actor: 'Reviewers',
        detail: 'Stakeholder edits resolved cleanly',
      },
      {
        label: '03 Executive Sign-Off',
        actor: 'Leadership',
        detail: 'Approved & archived for distribution',
      },
    ],
  },
  procurement: {
    header: 'Unit-Based Procurement Routing',
    stages: [
      {
        label: '01 Requisition Intake',
        actor: 'Requesting Unit',
        detail: 'Vendor quote & spec attached',
      },
      {
        label: '02 Unit & Budget Route',
        actor: 'Finance Control',
        detail: 'Role-gated approval thresholds applied',
      },
      {
        label: '03 Purchase Cleared',
        actor: 'Procurement',
        detail: 'Full compliance audit log stored',
      },
    ],
  },
  'career-fair': {
    header: 'Candidate Screening & Interview Flow',
    stages: [
      {
        label: '01 Profile & CV Upload',
        actor: 'Candidate',
        detail: 'Registered into virtual career track',
      },
      {
        label: '02 Panel CV Scoring',
        actor: 'Review Committee',
        detail: 'Shortlisted via structured rubric',
      },
      {
        label: '03 Interview Scheduled',
        actor: 'Hiring Team',
        detail: 'Automated slot notification issued',
      },
    ],
  },
  generic: {
    header: 'Structured Product Workflow Blueprint',
    stages: [
      {
        label: '01 Intake & Validation',
        actor: 'User Layer',
        detail: 'Schema-checked operational submission',
      },
      {
        label: '02 Automated Routing',
        actor: 'Logic Core',
        detail: 'Role-based rules & notifications applied',
      },
      {
        label: '03 Verified Outcome',
        actor: 'Audit Store',
        detail: 'Trackable real-time operational state',
      },
    ],
  },
};

export function EnterpriseAppDemo({ template, product }: EnterpriseAppDemoProps) {
  const safeKey =
    template === 'healthneutron' || template === 'ivisit' || template === 'stratify'
      ? 'generic'
      : template;
  const workflow = TEMPLATE_WORKFLOWS[safeKey] ?? TEMPLATE_WORKFLOWS.generic;
  const [activeStage, setActiveStage] = useState(0);
  const current = workflow.stages[activeStage] ?? workflow.stages[0]!;

  return (
    <div
      data-testid={`demo-${product.slug}`}
      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5 text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-primary-text)]">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          {workflow.header}
        </span>
        <span className="text-[11px] text-[var(--text-muted)]">Interactive Sample</span>
      </div>

      <div
        className="mt-3 grid gap-2 sm:grid-cols-3"
        role="tablist"
        aria-label={`${product.name} workflow stages`}
      >
        {workflow.stages.map((stage, idx) => {
          const isSelected = idx === activeStage;
          return (
            <button
              key={stage.label}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveStage(idx)}
              className={cn(
                'rounded-xl border p-3 text-left text-xs transition-colors',
                isSelected
                  ? 'border-[var(--accent-primary)] bg-[var(--surface-elevated)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold">{stage.label}</span>
                {idx <= activeStage && (
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-[var(--accent-secondary-text)]"
                    aria-hidden="true"
                  />
                )}
              </div>
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">{stage.actor}</p>
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3.5"
      >
        <p className="text-xs font-semibold text-[var(--text-primary)]">{current.label}</p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">{current.detail}</p>
      </div>
    </div>
  );
}
