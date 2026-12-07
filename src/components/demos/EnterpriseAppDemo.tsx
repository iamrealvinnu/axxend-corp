import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { ProductEmblem } from '@/components/products/ProductEmblem';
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
      className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[var(--shadow-sm)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-xs">
        <span className="inline-flex items-center gap-2 font-display font-semibold text-[var(--text-primary)]">
          <ProductEmblem kind="enterprise" size="xs" accentVar="var(--product-enterprise)" />
          {workflow.header}
        </span>
        <span className="text-[11px] font-medium text-[var(--text-muted)]">Interactive Sample</span>
      </div>

      <div className="p-3.5 sm:p-5">
        <div
          className="grid gap-2 sm:grid-cols-3"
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
                  'min-w-0 rounded-xl border p-3 text-left text-xs transition-colors',
                  isSelected
                    ? 'border-[var(--product-enterprise)] bg-[var(--surface-elevated)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{stage.label}</span>
                  {idx <= activeStage && (
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary-text)]"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="mt-1 text-[11px] text-[var(--text-muted)]">{stage.actor}</p>
              </button>
            );
          })}
        </div>

        {/* Continuous Stage Progress Indicator */}
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[var(--surface-inset)]">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${((activeStage + 1) / workflow.stages.length) * 100}%`,
              backgroundColor: 'var(--product-enterprise)',
            }}
          />
        </div>

        <div
          aria-live="polite"
          className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5"
        >
          <div>
            <p className="text-xs font-semibold text-[var(--text-primary)]">{current.label}</p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{current.detail}</p>
          </div>
          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-premium-text)]">
            {current.actor}
          </span>
        </div>
      </div>
    </div>
  );
}
