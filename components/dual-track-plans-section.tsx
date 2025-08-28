'use client';

import { useState, useMemo, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Info } from 'lucide-react';

// Types
type PlanType = 'fundedpro-2step' | 'fundedpro-1step' | 'fundedpro-lite';

// Constants
const PLAN_TYPES = [
  { id: 'fundedpro-2step', name: 'FundedPro 2-Step', isActive: true },
  { id: 'fundedpro-1step', name: 'FundedPro 1-Step', isActive: false },
  { id: 'fundedpro-lite', name: 'FundedPro Lite', isActive: false },
] as const;

// Plan data
const FUNDEDPRO_2STEP_PLANS = [
  { label: '$6,000', price: '$31' },
  { label: '$15,000', price: '$97' },
  { label: '$25,000', price: '$149' },
  { label: '$50,000', price: '$269' },
  { label: '$100,000', price: '$375' },
  { label: '$200,000', price: '$750' },
] as const;

const FUNDEDPRO_1STEP_PLANS = [
  { label: '$6,000', price: '$54' },
  { label: '$15,000', price: '$112' },
  { label: '$25,000', price: '$186' },
  { label: '$50,000', price: '$289' },
  { label: '$100,000', price: '$450' },
  { label: '$200,000', price: '$889' },
] as const;

const FUNDEDPRO_LITE_PLANS = [
  { label: '$6,000', price: '$25' },
  { label: '$15,000', price: '$87' },
  { label: '$25,000', price: '$139' },
  { label: '$50,000', price: '$249' },
  { label: '$100,000', price: '$350' },
  { label: '$200,000', price: '$720' },
] as const;

// Row data
const FUNDEDPRO_2STEP_ROWS = [
  {
    label: 'Phase 1 Profit Target',
    values: ['8%', '8%', '8%', '8%', '8%', '8%'],
  },
  {
    label: 'Phase 2 Profit Target',
    values: ['5%', '5%', '5%', '5%', '5%', '5%'],
  },
  {
    label: 'Maximum Overall Loss',
    values: [
      '10% ($600)',
      '10% ($1,500)',
      '10% ($2,500)',
      '10% ($5,000)',
      '10% ($10,000)',
      '10% ($20,000)',
    ],
  },
  {
    label: 'Maximum Daily Loss',
    values: [
      '5% ($300)',
      '5% ($750)',
      '5% ($1,250)',
      '5% ($2,500)',
      '5% ($5,000)',
      '5% ($10,000)',
    ],
  },
  { label: 'News Trading', values: ['✔', '✔', '✔', '✔', '✔', '✔'] },
  {
    label: 'Performance Reward Upto',
    values: ['95%', '95%', '95%', '95%', '95%', '95%'],
  },
  {
    label: 'Minimum Trading Days',
    values: ['3 Days', '3 Days', '3 Days', '3 Days', '3 Days', '3 Days'],
  },
  {
    label: 'First withdrawal',
    values: ['21 Days', '21 Days', '21 Days', '21 Days', '21 Days', '21 Days'],
  },
  {
    label: 'Refundable Fee',
    values: ['$31', '$97', '$149', '$269', '$375', '$750'],
  },
] as const;

const FUNDEDPRO_1STEP_ROWS = [
  {
    label: 'Profit Target',
    values: ['10%', '10%', '10%', '10%', '10%', '10%'],
  },
  {
    label: 'Maximum Overall Loss',
    values: [
      '6% ($360)',
      '6% ($900)',
      '6% ($1,500)',
      '6% ($3,000)',
      '6% ($6,000)',
      '6% ($12,000)',
    ],
  },
  {
    label: 'Maximum Daily Loss',
    values: [
      '3% ($180)',
      '3% ($450)',
      '3% ($750)',
      '3% ($1,500)',
      '3% ($3,000)',
      '3% ($6,000)',
    ],
  },
  { label: 'News Trading', values: ['✔', '✔', '✔', '✔', '✔', '✔'] },
  {
    label: 'Performance Reward Upto',
    values: ['95%', '95%', '95%', '95%', '95%', '95%'],
  },
  {
    label: 'Minimum Trading Days',
    values: ['2 Days', '2 Days', '2 Days', '2 Days', '2 Days', '2 Days'],
  },
  {
    label: 'First withdrawal',
    values: ['3 Days', '3 Days', '3 Days', '3 Days', '3 Days', '3 Days'],
  },
  {
    label: 'Refundable Fee',
    values: ['$54', '$112', '$186', '$289', '$450', '$889'],
  },
] as const;

const FUNDEDPRO_LITE_ROWS = [
  {
    label: 'Phase 1 Profit Target',
    values: ['8%', '8%', '8%', '8%', '8%', '8%'],
  },
  {
    label: 'Phase 2 Profit Target',
    values: ['4%', '4%', '4%', '4%', '4%', '4%'],
  },
  {
    label: 'Maximum Overall Loss',
    values: [
      '8% ($400)',
      '8% ($800)',
      '8% ($2,000)',
      '8% ($4,000)',
      '8% ($8,000)',
      '8% ($16,000)',
    ],
  },
  {
    label: 'Maximum Daily Loss',
    values: [
      '4% ($200)',
      '4% ($400)',
      '4% ($1,000)',
      '4% ($2,000)',
      '4% ($4,000)',
      '4% ($8,000)',
    ],
  },
  { label: 'News Trading', values: ['✔', '✔', '✔', '✔', '✔', '✔'] },
  {
    label: 'Performance Reward Upto',
    values: ['95%', '95%', '95%', '95%', '95%', '95%'],
  },
  {
    label: 'Minimum Trading Days',
    values: ['3 Days', '3 Days', '3 Days', '3 Days', '3 Days', '3 Days'],
  },
  {
    label: 'First withdrawal',
    values: ['21 Days', '21 Days', '21 Days', '21 Days', '21 Days', '21 Days'],
  },
  {
    label: 'Refundable Fee',
    values: ['$25', '$87', '$139', '$249', '$350', '$720'],
  },
] as const;

// Utility functions
const formatAccountSize = (label: string): string => {
  const amount = label.replace('$', '').replace(',', '');
  const num = parseInt(amount);
  return num >= 1000 ? `$${num / 1000}k` : label;
};

const openRegistrationPortal = (): void => {
  window.open('https://portal.thefundedpro.com/register', '_blank');
};

export function DualTrackPlansSection() {
  const [activePlanType, setActivePlanType] =
    useState<PlanType>('fundedpro-2step');
  const [activeMobilePlanIndex, setActiveMobilePlanIndex] = useState(0);
  const [clickFeedback, setClickFeedback] = useState<string>('');

  // Memoized data based on active plan type
  const { plans, rows } = useMemo(() => {
    switch (activePlanType) {
      case 'fundedpro-1step':
        return { plans: FUNDEDPRO_1STEP_PLANS, rows: FUNDEDPRO_1STEP_ROWS };
      case 'fundedpro-lite':
        return { plans: FUNDEDPRO_LITE_PLANS, rows: FUNDEDPRO_LITE_ROWS };
      default:
        return { plans: FUNDEDPRO_2STEP_PLANS, rows: FUNDEDPRO_2STEP_ROWS };
    }
  }, [activePlanType]);

  // Memoized plan details for mobile
  const selectedPlanDetails = useMemo(() => {
    return rows.map(row => ({
      label: row.label,
      value: row.values[activeMobilePlanIndex],
    }));
  }, [rows, activeMobilePlanIndex]);

  // Callbacks
  const handlePlanTypeChange = useCallback((planType: PlanType) => {
    console.log('Plan type changed to:', planType);
    setClickFeedback(`Plan type changed to: ${planType}`);
    setActivePlanType(planType);
    setActiveMobilePlanIndex(0);
    setTimeout(() => setClickFeedback(''), 2000);
  }, []);

  const handleMobilePlanSelect = useCallback(
    (index: number) => {
      console.log('Mobile plan selected:', index);
      setClickFeedback(`Plan selected: ${plans[index]?.label}`);
      setActiveMobilePlanIndex(index);
      setTimeout(() => setClickFeedback(''), 2000);
    },
    [plans]
  );

  const handleGetPlanClick = useCallback(() => {
    console.log('Get Plan button clicked');
    setClickFeedback('Get Plan clicked!');
    openRegistrationPortal();
    setTimeout(() => setClickFeedback(''), 2000);
  }, []);

  // Renderers
  const renderPlanTypeSelector = () => (
    <div className="relative z-10 mb-8 flex justify-center">
      <div
        className="inline-flex rounded-xl border border-white/20 bg-white/10 p-1 backdrop-blur-md"
        style={{ touchAction: 'manipulation', userSelect: 'none' }}
      >
        {PLAN_TYPES.map((planType, index) => (
          <button
            key={planType.id}
            onClick={() => handlePlanTypeChange(planType.id as PlanType)}
            onTouchStart={() => handlePlanTypeChange(planType.id as PlanType)}
            className={`relative cursor-pointer px-4 py-3 text-sm font-semibold transition-all duration-200 focus:ring-2 focus:ring-white/50 focus:outline-none sm:px-6 sm:text-base ${
              activePlanType === planType.id
                ? 'rounded-lg bg-white text-[#1a237e] shadow-lg'
                : 'bg-transparent text-gray-300 hover:text-white'
            } ${index === 0 ? 'rounded-l-lg' : ''} ${index === PLAN_TYPES.length - 1 ? 'rounded-r-lg' : ''}`}
            style={{
              minHeight: '48px',
              minWidth: '100px',
              flex: '1 1 auto',
              touchAction: 'manipulation',
              userSelect: 'none',
              pointerEvents: 'auto',
              maxWidth: '100%',
            }}
            aria-label={`Switch to ${planType.name}`}
          >
            {planType.name}
          </button>
        ))}
      </div>
    </div>
  );

  const renderMobileCards = () => (
    <div className="mt-4 block xl:hidden">
      {/* Account size selector chips */}
      <div
        className="flex gap-3 overflow-x-auto px-4 pt-2 pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {plans.map((plan, idx) => {
          const isActive = idx === activeMobilePlanIndex;
          return (
            <button
              key={plan.label}
              onClick={() => handleMobilePlanSelect(idx)}
              onTouchStart={() => handleMobilePlanSelect(idx)}
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'scale-110 border-[#00f7ff] bg-gradient-to-br from-[#00f7ff] to-[#0072ff] text-white shadow-[0_4px_15px_rgba(0,247,255,0.4)]'
                  : 'border-white/40 bg-white/5 text-white hover:scale-105 hover:border-white/60 hover:bg-white/10 active:scale-95'
              }`}
              style={{
                touchAction: 'manipulation',
                userSelect: 'none',
                pointerEvents: 'auto',
              }}
              aria-label={`Select ${plan.label} plan`}
            >
              {formatAccountSize(plan.label)}
            </button>
          );
        })}
      </div>

      {/* Selected plan card */}
      <div className="mt-2 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 via-white/8 to-white/5 shadow-2xl backdrop-blur-md">
        <div className="p-4 sm:p-5">
          <div className="text-center">
            <div className="mb-1 text-sm text-gray-300">Account Size</div>
            <div className="mb-4 text-2xl font-bold text-white sm:text-3xl">
              {formatAccountSize(plans[activeMobilePlanIndex].label)}
            </div>
            <div className="flex flex-col items-center gap-2">
              <Button
                onClick={handleGetPlanClick}
                onTouchStart={handleGetPlanClick}
                className="flex min-h-[55px] w-full cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-[#00f7ff] to-[#0072ff] py-3 text-center leading-tight font-bold text-white shadow-[0_3px_12px_rgba(0,247,255,0.3)] transition-all duration-200 hover:from-[#00e0ff] hover:to-[#005ce6] hover:shadow-[0_5px_18px_rgba(0,247,255,0.45)] focus-visible:ring-2 focus-visible:ring-[#00f7ff]/40"
              >
                <div className="flex flex-col items-center justify-center text-center">
                  <span className="text-base font-semibold tracking-wide sm:text-lg">
                    Get Plan
                  </span>
                  <span className="text-xs font-medium text-white/80 sm:text-sm">
                    {plans[activeMobilePlanIndex].price}
                  </span>
                </div>
              </Button>
            </div>
          </div>

          <div className="mt-6 divide-y divide-white/10">
            {selectedPlanDetails.map(item => (
              <div
                key={item.label}
                className="flex items-center justify-between py-3"
              >
                <div className="flex items-center gap-2 font-medium text-gray-200">
                  <Info className="text-brand-cyan h-4 w-4" />
                  <span className="text-sm">{item.label}</span>
                </div>
                <div className="text-sm font-semibold text-white">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderDesktopTable = () => (
    <div className="mt-8 hidden xl:block">
      <div className="mx-auto w-full max-w-[1200px] overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/8 via-white/6 to-white/4 shadow-2xl backdrop-blur-md xl:max-w-[1400px] 2xl:max-w-[1600px]">
        {/* Header Row */}
        <div className="grid grid-cols-7">
          <div className="bg-[rgba(30,41,59,0.85)] p-4 text-sm font-semibold text-gray-300 backdrop-blur-md xl:p-5 xl:text-base">
            Account Size
          </div>
          {plans.map(plan => (
            <div
              key={plan.label}
              className="from-brand-cyan/30 via-brand-cyan/20 bg-gradient-to-br to-[#1a237e]/70 p-4 text-center text-white xl:p-5"
            >
              <div className="text-sm font-bold whitespace-nowrap xl:text-base">
                {plan.label}
              </div>
              <div className="mt-3 flex flex-col items-center gap-2 xl:mt-4">
                <Button
                  onClick={handleGetPlanClick}
                  onTouchStart={handleGetPlanClick}
                  className="mx-auto flex min-h-[40px] w-4/5 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-[#00f7ff] to-[#0072ff] py-2 text-center leading-tight font-bold text-white shadow-[0_2px_8px_rgba(0,247,255,0.3)] transition-all duration-200 hover:from-[#00e0ff] hover:to-[#005ce6] hover:shadow-[0_3px_12px_rgba(0,247,255,0.45)] focus-visible:ring-2 focus-visible:ring-[#00f7ff]/40 xl:min-h-[45px] xl:w-3/4 xl:py-2.5"
                >
                  <div className="flex flex-col items-center justify-center text-center">
                    <span className="text-xs font-semibold tracking-wide xl:text-sm">
                      Get Plan
                    </span>
                    <span className="text-xs font-medium text-white/80">
                      {plan.price}
                    </span>
                  </div>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Data Rows */}
        {rows.map((row, idx) => (
          <div
            key={row.label}
            className={`grid grid-cols-7 ${idx === 0 ? '' : 'border-t border-white/10'}`}
          >
            <div className="bg-[rgba(30,41,59,0.85)] p-3 text-left text-sm font-medium text-gray-200 backdrop-blur-md xl:p-4 xl:text-base">
              {row.label}
              {row.label === 'Refundable Fee' && (
                <div className="mt-1 text-xs font-normal text-gray-400">
                  (We refund the full price)
                </div>
              )}
            </div>
            {row.values.map((value, i) => (
              <div
                key={i}
                className="bg-transparent p-3 text-center text-sm whitespace-nowrap text-white xl:p-4 xl:text-base"
              >
                {value}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  const renderPlanContent = () => {
    const planTitles = {
      'fundedpro-2step': {
        title: 'FundedPro 2-Step Challenge',
        subtitle: 'Two-phase evaluation process',
      },
      'fundedpro-1step': {
        title: 'FundedPro 1-Step Challenge',
        subtitle: 'Single-phase evaluation process',
      },
      'fundedpro-lite': {
        title: 'FundedPro Lite Challenge',
        subtitle: 'Simplified evaluation process',
      },
    };

    const { title, subtitle } = planTitles[activePlanType];

    return (
      <div className="track-section active">
        <div className="track-header">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        {renderMobileCards()}
        {renderDesktopTable()}
      </div>
    );
  };

  return (
    <section
      id="plans"
      className="bg-brand-gradient relative scroll-mt-24 overflow-hidden py-20 md:scroll-mt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="font-display mb-4 text-4xl font-bold text-white md:text-5xl">
            Choose Your <span className="text-brand-cyan">Trading Track</span>
          </h2>
          <p className="mx-auto max-w-sm px-2 text-sm leading-relaxed text-gray-300 sm:max-w-lg sm:px-4 sm:text-base md:max-w-4xl md:px-4 md:text-base lg:max-w-4xl lg:text-xl xl:max-w-5xl xl:text-2xl">
            Multiple flexible funding models designed for different trader
            profiles and experience levels
          </p>
        </div>

        {renderPlanTypeSelector()}
        {clickFeedback && (
          <div className="pointer-events-none fixed top-4 left-1/2 z-50 -translate-x-1/2 transform animate-pulse rounded-lg bg-green-500 px-4 py-2 text-white shadow-lg">
            {clickFeedback}
          </div>
        )}
        {renderPlanContent()}
      </div>
    </section>
  );
}
