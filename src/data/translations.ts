import type { LanguageCode } from '../types/finsave';

export interface Translations {
  appName: string;
  tagline: string;
  simulatedNotice: string;
  simulatedShort: string;
  illustrativeNote: string;

  // Navigation
  nav_dashboard: string;
  nav_income: string;
  nav_engine: string;
  nav_goals: string;
  nav_analytics: string;
  nav_notifications: string;
  nav_literacy: string;
  nav_profile: string;
  nav_logout: string;

  // Languages
  lang_en: string;
  lang_te: string;
  lang_hi: string;
  language_label: string;

  // Auth
  auth_welcome_title: string;
  auth_welcome_sub: string;
  auth_login_tab: string;
  auth_signup_tab: string;
  auth_name: string;
  auth_name_placeholder: string;
  auth_email: string;
  auth_email_placeholder: string;
  auth_password: string;
  auth_password_placeholder: string;
  auth_occupation: string;
  auth_occupation_placeholder: string;
  auth_login_btn: string;
  auth_signup_btn: string;
  auth_demo_btn: string;
  auth_demo_note: string;
  auth_local_security: string;
  auth_err_required: string;
  auth_err_email: string;
  auth_err_password: string;
  auth_err_invalid: string;
  auth_err_exists: string;
  auth_photo_caption: string;
  auth_photo_sub: string;

  // Voice
  voice_read_aloud: string;
  voice_stop_reading: string;
  voice_input_start: string;
  voice_input_stop: string;
  voice_listening: string;
  voice_unsupported: string;
  voice_heard: string;
  voice_no_number: string;
  voice_tts_unsupported: string;

  // Dashboard
  dash_title: string;
  dash_greeting: string;
  dash_quick_checkin: string;
  dash_review_suggestion: string;
  dash_total_income: string;
  dash_total_savings: string;
  dash_week_income: string;
  dash_week_savings: string;
  dash_unallocated: string;
  dash_allocated_goals: string;
  dash_income_chart: string;
  dash_savings_chart: string;
  dash_recent_activity: string;
  dash_recent_notifications: string;
  dash_view_all: string;
  dash_empty_title: string;
  dash_empty_desc: string;
  dash_pending_title: string;
  dash_pending_desc: string;
  dash_all_simulated: string;
  dash_no_activity: string;
  dash_no_notifications: string;

  // Income Check-in
  inc_title: string;
  inc_subtitle: string;
  inc_voice_instruction: string;
  inc_form_add: string;
  inc_form_edit: string;
  inc_amount: string;
  inc_amount_placeholder: string;
  inc_source: string;
  inc_source_custom: string;
  inc_week_date: string;
  inc_category: string;
  inc_cat_low: string;
  inc_cat_medium: string;
  inc_cat_high: string;
  inc_cat_auto_hint: string;
  inc_notes: string;
  inc_notes_placeholder: string;
  inc_save_btn: string;
  inc_update_btn: string;
  inc_cancel_edit: string;
  inc_history_title: string;
  inc_search_placeholder: string;
  inc_filter_all: string;
  inc_empty: string;
  inc_err_amount: string;
  inc_err_source: string;
  inc_err_date: string;
  inc_delete_confirm: string;
  inc_col_date: string;
  inc_col_source: string;
  inc_col_category: string;
  inc_col_amount: string;
  inc_col_actions: string;

  // Sources
  src_delivery: string;
  src_freelance: string;
  src_retail: string;
  src_repair: string;
  src_tutoring: string;
  src_agriculture: string;
  src_other: string;

  // Adaptive Savings Engine
  eng_title: string;
  eng_subtitle: string;
  eng_active_heading: string;
  eng_no_pending_title: string;
  eng_no_pending_desc: string;
  eng_log_income_cta: string;
  eng_class_lean: string;
  eng_class_steady: string;
  eng_class_strong: string;
  eng_suggested_label: string;
  eng_of_income: string;
  eng_why_heading: string;
  eng_reason_base: string;
  eng_reason_lean_hist: string;
  eng_reason_strong_hist: string;
  eng_reason_steady_hist: string;
  eng_reason_no_hist_lean: string;
  eng_reason_no_hist_steady: string;
  eng_reason_no_hist_strong: string;
  eng_never_forced: string;
  eng_assign_goal: string;
  eng_assign_none: string;
  eng_accept_btn: string;
  eng_modify_btn: string;
  eng_modify_label: string;
  eng_confirm_modified_btn: string;
  eng_skip_btn: string;
  eng_skip_note: string;
  eng_sim_heading: string;
  eng_sim_desc: string;
  eng_sim_input_label: string;
  eng_sim_try_preset: string;
  eng_table_heading: string;
  eng_table_income: string;
  eng_table_suggested: string;
  eng_table_share: string;
  eng_table_week_type: string;
  eng_tier_lean: string;
  eng_tier_steady: string;
  eng_tier_strong: string;
  eng_decisions_heading: string;
  eng_action_accepted: string;
  eng_action_modified: string;
  eng_action_skipped: string;
  eng_err_custom_amt: string;

  // Goals
  goals_title: string;
  goals_subtitle: string;
  goals_create_btn: string;
  goals_edit_title: string;
  goals_create_title: string;
  goals_name_label: string;
  goals_name_placeholder: string;
  goals_target_label: string;
  goals_icon_label: string;
  goals_desc_label: string;
  goals_save_btn: string;
  goals_add_money_btn: string;
  goals_contrib_title: string;
  goals_contrib_amount: string;
  goals_contrib_note: string;
  goals_contrib_submit: string;
  goals_contrib_available: string;
  goals_reached_label: string;
  goals_saved_of: string;
  goals_remaining: string;
  goals_complete_text: string;
  goals_history_title: string;
  goals_history_empty: string;
  goals_delete_confirm: string;
  goals_err_name: string;
  goals_err_target: string;
  goals_err_contrib: string;
  goals_err_exceeds: string;
  goal_emergency: string;
  goal_education: string;
  goal_medical: string;
  goal_vehicle: string;
  goal_personal: string;
  goals_summary_total: string;
  goals_summary_allocated: string;
  goals_summary_unallocated: string;

  // Analytics
  ana_title: string;
  ana_subtitle: string;
  ana_avg_income: string;
  ana_avg_savings: string;
  ana_highest_week: string;
  ana_lowest_week: string;
  ana_savings_rate: string;
  ana_week_change: string;
  ana_comparison_chart: string;
  ana_weekly_table: string;
  ana_activity_ledger: string;
  ana_filter_action_all: string;
  ana_empty: string;
  ana_col_week: string;
  ana_col_income: string;
  ana_col_suggested: string;
  ana_col_saved: string;
  ana_col_status: string;

  // Notifications
  notif_title: string;
  notif_subtitle: string;
  notif_mark_all: string;
  notif_clear_all: string;
  notif_mark_read: string;
  notif_empty: string;
  notif_income_title: string;
  notif_income_msg: string;
  notif_suggestion_title: string;
  notif_suggestion_msg: string;
  notif_goal_title: string;
  notif_goal_msg: string;
  notif_skip_title: string;
  notif_skip_msg: string;

  // Financial Literacy
  lit_title: string;
  lit_subtitle: string;
  lit_tip1_title: string;
  lit_tip1_body: string;
  lit_tip1_action: string;
  lit_tip2_title: string;
  lit_tip2_body: string;
  lit_tip2_action: string;
  lit_tip3_title: string;
  lit_tip3_body: string;
  lit_tip3_action: string;
  lit_tip4_title: string;
  lit_tip4_body: string;
  lit_tip4_action: string;
  lit_split_title: string;
  lit_split_desc: string;
  lit_split_income: string;
  lit_split_essentials: string;
  lit_split_buffer: string;
  lit_split_savings: string;
  lit_read_tip: string;

  // Profile
  prof_title: string;
  prof_subtitle: string;
  prof_details_heading: string;
  prof_location: string;
  prof_location_placeholder: string;
  prof_save_btn: string;
  prof_demo_badge: string;
  prof_data_heading: string;
  prof_data_desc: string;
  prof_reset_demo: string;
  prof_clear_all: string;
  prof_reset_confirm: string;
  prof_clear_confirm: string;
  prof_logout_btn: string;
  prof_voice_test: string;
  prof_voice_sample: string;

  // Common actions
  btn_edit: string;
  btn_delete: string;
  btn_cancel: string;
  btn_confirm: string;
  btn_close: string;
  btn_save: string;
  toast_income_added: string;
  toast_income_updated: string;
  toast_income_deleted: string;
  toast_savings_accepted: string;
  toast_savings_modified: string;
  toast_savings_skipped: string;
  toast_goal_created: string;
  toast_goal_updated: string;
  toast_goal_deleted: string;
  toast_contrib_added: string;
  toast_contrib_removed: string;
  toast_profile_saved: string;
  toast_demo_reset: string;
  toast_data_cleared: string;
}

export const TRANSLATIONS: Record<LanguageCode, Translations> = {
  en: {
    appName: 'FinSave',
    tagline: 'Save Smart. Save According to Your Earnings.',
    simulatedNotice: 'All balances and savings shown here are simulated for demonstration. No real money moves and no bank details are collected.',
    simulatedShort: 'Simulated balance',
    illustrativeNote: 'Sample amounts are illustrative examples, not financial advice.',

    nav_dashboard: 'Dashboard',
    nav_income: 'Income Check-in',
    nav_engine: 'Adaptive Savings',
    nav_goals: 'Savings Goals',
    nav_analytics: 'History & Analytics',
    nav_notifications: 'Notifications',
    nav_literacy: 'Financial Tips',
    nav_profile: 'Profile',
    nav_logout: 'Log out',

    lang_en: 'English',
    lang_te: 'తెలుగు',
    lang_hi: 'हिन्दी',
    language_label: 'Language',

    auth_welcome_title: 'Flexible savings built around real weekly earnings',
    auth_welcome_sub: 'Log what you earn each week, review gentle savings suggestions matched to strong or lean weeks, and organize simulated goals at your own pace.',
    auth_login_tab: 'Log in',
    auth_signup_tab: 'Create account',
    auth_name: 'Full name',
    auth_name_placeholder: 'e.g., Ravi Kumar',
    auth_email: 'Email address',
    auth_email_placeholder: 'you@example.com',
    auth_password: 'Password',
    auth_password_placeholder: 'At least 4 characters',
    auth_occupation: 'Work type',
    auth_occupation_placeholder: 'e.g., Delivery partner, Artisan, Tutor',
    auth_login_btn: 'Log in',
    auth_signup_btn: 'Create account',
    auth_demo_btn: 'Enter with Demo Account',
    auth_demo_note: 'No bank credentials or signup required. Pre-loaded with 6 sample weeks you can edit or reset.',
    auth_local_security: 'Local demo mode · Data stays in your browser storage.',
    auth_err_required: 'Please complete all required fields.',
    auth_err_email: 'Please enter a valid email address.',
    auth_err_password: 'Password must be at least 4 characters.',
    auth_err_invalid: 'Email or password does not match a local account. Try Demo Account.',
    auth_err_exists: 'An account with this email already exists. Please log in.',
    auth_photo_caption: 'Save more on strong weeks, rest easy on lean weeks.',
    auth_photo_sub: 'No forced deductions · No bank linking · Simulated prototype',

    voice_read_aloud: 'Read aloud',
    voice_stop_reading: 'Stop audio',
    voice_input_start: 'Speak amount',
    voice_input_stop: 'Stop listening',
    voice_listening: 'Listening for your weekly income...',
    voice_unsupported: 'Voice input is not supported in this browser. Please type the amount manually.',
    voice_heard: 'Heard',
    voice_no_number: 'Could not detect a number. Please try saying an amount like "five thousand" or type manually.',
    voice_tts_unsupported: 'Read-aloud audio is not supported in this browser.',

    dash_title: 'Dashboard',
    dash_greeting: 'Welcome back, {name}',
    dash_quick_checkin: 'Weekly Check-in',
    dash_review_suggestion: 'Review Suggestion',
    dash_total_income: 'Total simulated income',
    dash_total_savings: 'Total simulated savings',
    dash_week_income: 'Latest week income',
    dash_week_savings: 'Latest week savings',
    dash_unallocated: 'Available to allocate',
    dash_allocated_goals: 'Allocated to goals',
    dash_income_chart: 'Weekly Income',
    dash_savings_chart: 'Weekly Savings',
    dash_recent_activity: 'Recent Activity',
    dash_recent_notifications: 'Notifications',
    dash_view_all: 'View all',
    dash_empty_title: 'No weekly records yet',
    dash_empty_desc: 'Start with a weekly income check-in to generate your first adaptive savings suggestion.',
    dash_pending_title: 'Adaptive savings suggestion ready',
    dash_pending_desc: 'Based on your {income} week ({source}), we suggest setting aside {suggested}. You can accept, modify, or skip.',
    dash_all_simulated: 'Simulated totals',
    dash_no_activity: 'No activity recorded yet.',
    dash_no_notifications: 'You are all caught up.',

    inc_title: 'Weekly Income Check-in',
    inc_subtitle: 'Record earnings for any week by typing or speaking. Saving triggers a flexible adaptive suggestion.',
    inc_voice_instruction: 'Enter your weekly income in rupees, pick your income source and category, then save to see a flexible savings suggestion.',
    inc_form_add: 'Log Weekly Income',
    inc_form_edit: 'Edit Income Record',
    inc_amount: 'Weekly income amount (₹)',
    inc_amount_placeholder: 'e.g., 5000',
    inc_source: 'Income source',
    inc_source_custom: 'Enter custom source',
    inc_week_date: 'Week date',
    inc_category: 'Income category',
    inc_cat_low: 'Low',
    inc_cat_medium: 'Medium',
    inc_cat_high: 'High',
    inc_cat_auto_hint: 'Auto-selected from your earnings. You can change it anytime.',
    inc_notes: 'Notes (optional)',
    inc_notes_placeholder: 'e.g., Festival bonus, rain slowed trips',
    inc_save_btn: 'Save & Suggest Savings',
    inc_update_btn: 'Update Record',
    inc_cancel_edit: 'Cancel edit',
    inc_history_title: 'Recorded Weekly Income',
    inc_search_placeholder: 'Search source or notes...',
    inc_filter_all: 'All',
    inc_empty: 'No income entries match your filter.',
    inc_err_amount: 'Please enter a valid income amount greater than ₹0.',
    inc_err_source: 'Please specify an income source.',
    inc_err_date: 'Please select a valid date.',
    inc_delete_confirm: 'Delete this income record? Associated totals will recalculate immediately.',
    inc_col_date: 'Week',
    inc_col_source: 'Source',
    inc_col_category: 'Category',
    inc_col_amount: 'Amount',
    inc_col_actions: 'Actions',

    src_delivery: 'Delivery & Ride-Share',
    src_freelance: 'Freelance & Gig Work',
    src_retail: 'Small Shop / Retail',
    src_repair: 'Local Repair Work',
    src_tutoring: 'Tutoring & Classes',
    src_agriculture: 'Farm / Seasonal Work',
    src_other: 'Other',

    eng_title: 'Adaptive Savings Engine',
    eng_subtitle: 'Flexible suggestions tailored to each week’s earnings and your recent history. Saving is always optional.',
    eng_active_heading: 'Current Savings Suggestion',
    eng_no_pending_title: 'No pending suggestion',
    eng_no_pending_desc: 'Log a weekly income check-in to receive a personalized suggestion, or test any amount in the simulator below.',
    eng_log_income_cta: 'Log weekly income',
    eng_class_lean: 'Lean week',
    eng_class_steady: 'Steady week',
    eng_class_strong: 'Strong week',
    eng_suggested_label: 'Suggested simulated savings',
    eng_of_income: '{rate}% of {income} weekly income',
    eng_why_heading: 'Why this amount was suggested',
    eng_reason_base: 'Tiered guideline for {income} gives a base of {base}.',
    eng_reason_lean_hist: 'Your {count}-week average is {avg}. Because this week is lower, the suggestion was gently eased by 25% so essentials stay covered.',
    eng_reason_strong_hist: 'Your {count}-week average is {avg}. Because this is a stronger week, the suggestion nudges up slightly to build a cushion for slower weeks.',
    eng_reason_steady_hist: 'This week is close to your {count}-week average of {avg}, so the standard guideline rate applies.',
    eng_reason_no_hist_lean: 'This is a lighter earning week. Keep the amount small, or feel free to skip without guilt.',
    eng_reason_no_hist_steady: 'A balanced mid-range week lets you set aside around 10% comfortably.',
    eng_reason_no_hist_strong: 'A higher earning week is a good moment to tuck a little extra away for slower weeks.',
    eng_never_forced: 'You are always in control. Never save money you need for daily essentials.',
    eng_assign_goal: 'Optional: assign directly to a goal',
    eng_assign_none: 'Keep unallocated in simulated savings',
    eng_accept_btn: 'Accept suggestion',
    eng_modify_btn: 'Modify amount',
    eng_modify_label: 'Your custom simulated savings amount (₹)',
    eng_confirm_modified_btn: 'Confirm custom amount',
    eng_skip_btn: 'Skip this week',
    eng_skip_note: 'No penalty for skipping during lean weeks.',
    eng_sim_heading: 'Try Any Weekly Income',
    eng_sim_desc: 'Preview how the adaptive formula responds to different earnings using your actual history.',
    eng_sim_input_label: 'Test weekly income (₹)',
    eng_sim_try_preset: 'Quick examples',
    eng_table_heading: 'Illustrative Reference Tiers',
    eng_table_income: 'Weekly income',
    eng_table_suggested: 'Suggested savings',
    eng_table_share: 'Share',
    eng_table_week_type: 'Typical week',
    eng_tier_lean: 'Lean',
    eng_tier_steady: 'Steady',
    eng_tier_strong: 'Strong',
    eng_decisions_heading: 'Recent Savings Decisions',
    eng_action_accepted: 'Accepted',
    eng_action_modified: 'Modified',
    eng_action_skipped: 'Skipped',
    eng_err_custom_amt: 'Enter a value between ₹0 and your weekly income.',

    goals_title: 'Savings Goals',
    goals_subtitle: 'Organize simulated savings toward priorities. Progress is shown in clear numbers and percentages.',
    goals_create_btn: 'Create goal',
    goals_edit_title: 'Edit Goal',
    goals_create_title: 'Create New Goal',
    goals_name_label: 'Goal name',
    goals_name_placeholder: 'e.g., New Sewing Machine',
    goals_target_label: 'Target amount (₹)',
    goals_icon_label: 'Icon',
    goals_desc_label: 'Short note (optional)',
    goals_save_btn: 'Save goal',
    goals_add_money_btn: 'Add savings',
    goals_contrib_title: 'Add Simulated Savings to Goal',
    goals_contrib_amount: 'Contribution amount (₹)',
    goals_contrib_note: 'Note (optional)',
    goals_contrib_submit: 'Confirm contribution',
    goals_contrib_available: 'Unallocated simulated savings available: {amount}',
    goals_reached_label: '{percent} reached',
    goals_saved_of: '{saved} of {target}',
    goals_remaining: '{amount} remaining',
    goals_complete_text: 'Target reached',
    goals_history_title: 'Contribution History',
    goals_history_empty: 'No contributions recorded yet.',
    goals_delete_confirm: 'Delete this goal? Any allocated savings will return to your unallocated simulated balance.',
    goals_err_name: 'Please enter a goal name.',
    goals_err_target: 'Please enter a target amount greater than ₹0.',
    goals_err_contrib: 'Please enter an amount greater than ₹0.',
    goals_err_exceeds: 'Amount exceeds your available unallocated simulated savings ({available}).',
    goal_emergency: 'Emergency Fund',
    goal_education: 'Education',
    goal_medical: 'Medical Expenses',
    goal_vehicle: 'Vehicle',
    goal_personal: 'Personal Goals',
    goals_summary_total: 'Total simulated savings',
    goals_summary_allocated: 'Allocated across goals',
    goals_summary_unallocated: 'Available unallocated',

    ana_title: 'History & Analytics',
    ana_subtitle: 'Review weekly trends, compare income against savings, and audit every simulated activity.',
    ana_avg_income: 'Average weekly income',
    ana_avg_savings: 'Average weekly savings',
    ana_highest_week: 'Highest week',
    ana_lowest_week: 'Lowest week',
    ana_savings_rate: 'Overall savings rate',
    ana_week_change: 'Latest vs previous week',
    ana_comparison_chart: 'Weekly Income vs Savings',
    ana_weekly_table: 'Weekly Summary',
    ana_activity_ledger: 'Savings Activity History',
    ana_filter_action_all: 'All actions',
    ana_empty: 'Log at least one weekly record to view analytics.',
    ana_col_week: 'Week',
    ana_col_income: 'Income',
    ana_col_suggested: 'Suggested',
    ana_col_saved: 'Saved',
    ana_col_status: 'Decision',

    notif_title: 'Notifications',
    notif_subtitle: 'Updates for recorded income, adaptive suggestions, goal contributions, and lean-week skips.',
    notif_mark_all: 'Mark all read',
    notif_clear_all: 'Clear all',
    notif_mark_read: 'Mark read',
    notif_empty: 'No notifications yet.',
    notif_income_title: 'Weekly income recorded',
    notif_income_msg: 'Logged {amount} from {source}.',
    notif_suggestion_title: 'Savings suggestion ready',
    notif_suggestion_msg: 'Suggested {suggested} for your {income} week. Review anytime to accept, modify, or skip.',
    notif_goal_title: 'Savings goal updated',
    notif_goal_msg: 'Allocated {amount} to {goal}.',
    notif_skip_title: 'Skipped lean week — that is okay',
    notif_skip_msg: 'No savings deducted for your {amount} week. Covering essentials always comes first.',

    lit_title: 'Financial Literacy Tips',
    lit_subtitle: 'Simple, practical habits designed for workers whose earnings change from week to week.',
    lit_tip1_title: 'Build the habit, not a fixed amount',
    lit_tip1_body: 'With variable income, saving a percentage of what you actually earn works far better than forcing the same rupee amount every week.',
    lit_tip1_action: 'Try saving around 5% on lean weeks and 12% to 15% on strong weeks.',
    lit_tip2_title: 'Let strong weeks protect lean weeks',
    lit_tip2_body: 'During festivals, busy seasons, or bonus weeks, income climbs higher than usual. Setting aside a little extra creates peace of mind when rain or slow days arrive.',
    lit_tip2_action: 'Review your average weekly earnings after every check-in to spot strong weeks.',
    lit_tip3_title: 'Start your emergency fund small',
    lit_tip3_body: 'An emergency cushion helps cover unexpected repairs, medicine, or slow work weeks without borrowing at high interest. Even ₹100 adds up over time.',
    lit_tip3_action: 'Aim first for one week of essential expenses, then gradually grow to four weeks.',
    lit_tip4_title: 'Simple weekly budgeting',
    lit_tip4_body: 'Before spending a weekly payout, mentally divide it into three parts: essential living costs, a short-term buffer for next week, and flexible savings.',
    lit_tip4_action: 'Pay essentials first, and only save what leaves you comfortable.',
    lit_split_title: 'Quick Weekly Split Estimator',
    lit_split_desc: 'Enter any weekly payout to see an illustrative three-part breakdown (not financial advice).',
    lit_split_income: 'Weekly earnings (₹)',
    lit_split_essentials: 'Essentials (approx. 70%)',
    lit_split_buffer: 'Short-term buffer (approx. 20%)',
    lit_split_savings: 'Adaptive savings suggestion',
    lit_read_tip: 'Listen',

    prof_title: 'Profile & Settings',
    prof_subtitle: 'Manage your local demo profile, language, audio guidance, and sample data.',
    prof_details_heading: 'Account Details',
    prof_location: 'City / Area',
    prof_location_placeholder: 'e.g., Hyderabad, Telangana',
    prof_save_btn: 'Save changes',
    prof_demo_badge: 'Demo Account · Simulated',
    prof_data_heading: 'Demo Data Management',
    prof_data_desc: 'All records are stored locally in your browser. Reset restores the 6 illustrative sample weeks; Clear starts from an empty tracker.',
    prof_reset_demo: 'Reset sample demo data',
    prof_clear_all: 'Clear all data',
    prof_reset_confirm: 'Replace current records with the initial 6 sample weeks?',
    prof_clear_confirm: 'Delete all recorded income, savings, contributions, and notifications?',
    prof_logout_btn: 'Log out',
    prof_voice_test: 'Test read-aloud voice',
    prof_voice_sample: 'Welcome to FinSave. Save smart and save according to your earnings.',

    btn_edit: 'Edit',
    btn_delete: 'Delete',
    btn_cancel: 'Cancel',
    btn_confirm: 'Confirm',
    btn_close: 'Close',
    btn_save: 'Save',
    toast_income_added: 'Weekly income logged and suggestion generated.',
    toast_income_updated: 'Income record updated.',
    toast_income_deleted: 'Income record deleted.',
    toast_savings_accepted: 'Simulated savings added to your balance.',
    toast_savings_modified: 'Custom simulated savings recorded.',
    toast_savings_skipped: 'Week skipped. No savings deducted.',
    toast_goal_created: 'Savings goal created.',
    toast_goal_updated: 'Savings goal updated.',
    toast_goal_deleted: 'Savings goal deleted.',
    toast_contrib_added: 'Simulated contribution added to goal.',
    toast_contrib_removed: 'Contribution removed and returned to unallocated balance.',
    toast_profile_saved: 'Profile updated.',
    toast_demo_reset: 'Sample demo data restored.',
    toast_data_cleared: 'All data cleared.',
  },

  te: {
    appName: 'FinSave',
    tagline: 'తెలివిగా పొదుపు చేయండి. మీ ఆదాయానికి అనుగుణంగా పొదుపు చేయండి.',
    simulatedNotice: 'ఇక్కడ చూపిన అన్ని బ్యాలెన్స్‌లు మరియు పొదుపు డెమో కోసం సిమ్యులేట్ చేయబడినవి మాత్రమే. అసలు డబ్బు లావాదేవీలు లేవు, బ్యాంకు వివరాలు సేకరించము.',
    simulatedShort: 'సిమ్యులేటెడ్ బ్యాలెన్స్',
    illustrativeNote: 'ఈ మొత్తాలు ఉదాహరణల కోసం మాత్రమే, ఆర్థిక సలహా కాదు.',

    nav_dashboard: 'డాష్‌బోర్డ్',
    nav_income: 'వారపు ఆదాయం',
    nav_engine: 'అనుకూల పొదుపు',
    nav_goals: 'పొదుపు లక్ష్యాలు',
    nav_analytics: 'చరిత్ర & విశ్లేషణ',
    nav_notifications: 'నోటిఫికేషన్లు',
    nav_literacy: 'ఆర్థిక సూచనలు',
    nav_profile: 'ప్రొఫైల్',
    nav_logout: 'లాగ్ అవుట్',

    lang_en: 'English',
    lang_te: 'తెలుగు',
    lang_hi: 'हिन्दी',
    language_label: 'భాష',

    auth_welcome_title: 'వారపు ఆదాయానికి తగిన సులభమైన పొదుపు',
    auth_welcome_sub: 'ప్రతి వారం మీ ఆదాయాన్ని నమోదు చేయండి, ఎక్కువ లేదా తక్కువ ఆదాయ వారాలకు తగిన పొదుపు సూచనలను చూడండి.',
    auth_login_tab: 'లాగిన్',
    auth_signup_tab: 'ఖాతా తెరవండి',
    auth_name: 'పూర్తి పేరు',
    auth_name_placeholder: 'ఉదా., రవి కుమార్',
    auth_email: 'ఇమెయిల్ చిరునామా',
    auth_email_placeholder: 'you@example.com',
    auth_password: 'పాస్‌వర్డ్',
    auth_password_placeholder: 'కనీసం 4 అక్షరాలు',
    auth_occupation: 'పని రకం',
    auth_occupation_placeholder: 'ఉదా., డెలివరీ, టైలరింగ్, ట్యూషన్',
    auth_login_btn: 'లాగిన్ చేయండి',
    auth_signup_btn: 'ఖాతా సృష్టించండి',
    auth_demo_btn: 'డెమో ఖాతాతో ప్రవేశించండి',
    auth_demo_note: 'బ్యాంకు వివరాలు అవసరం లేదు. 6 వారాల నమూనా డేటాతో వెంటనే ప్రయత్నించండి.',
    auth_local_security: 'స్థానిక డెమో మోడ్ · డేటా మీ బ్రౌజర్‌లో మాత్రమే సేవ్ అవుతుంది.',
    auth_err_required: 'దయచేసి అన్ని అవసరమైన వివరాలను నింపండి.',
    auth_err_email: 'దయచేసి సరైన ఇమెయిల్ నమోదు చేయండి.',
    auth_err_password: 'పాస్‌వర్డ్ కనీసం 4 అక్షరాలు ఉండాలి.',
    auth_err_invalid: 'ఇమెయిల్ లేదా పాస్‌వర్డ్ సరిపోలలేదు. డెమో ఖాతాను ప్రయత్నించండి.',
    auth_err_exists: 'ఈ ఇమెయిల్‌తో ఇప్పటికే ఖాతా ఉంది. దయచేసి లాగిన్ చేయండి.',
    auth_photo_caption: 'మంచి ఆదాయ వారంలో కొంచెం ఎక్కువ, తక్కువ వారంలో ఒత్తిడి లేకుండా.',
    auth_photo_sub: 'బలవంతపు కోతలు లేవు · బ్యాంకు లింక్ లేదు · సిమ్యులేటెడ్ డెమో',

    voice_read_aloud: 'వినిపించండి',
    voice_stop_reading: 'ఆపండి',
    voice_input_start: 'మాట్లాడి నమోదు',
    voice_input_stop: 'వినడం ఆపండి',
    voice_listening: 'మీ వారపు ఆదాయాన్ని వింటున్నాము...',
    voice_unsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ సపోర్ట్ లేదు. దయచేసి టైప్ చేయండి.',
    voice_heard: 'విన్న పదం',
    voice_no_number: 'సంఖ్య గుర్తించలేకపోయాము. దయచేసి మళ్లీ చెప్పండి లేదా టైప్ చేయండి.',
    voice_tts_unsupported: 'ఈ బ్రౌజర్‌లో చదివి వినిపించే సౌకర్యం లేదు.',

    dash_title: 'డాష్‌బోర్డ్',
    dash_greeting: 'స్వాగతం, {name}',
    dash_quick_checkin: 'వారపు ఆదాయ నమోదు',
    dash_review_suggestion: 'సూచన చూడండి',
    dash_total_income: 'మొత్తం సిమ్యులేటెడ్ ఆదాయం',
    dash_total_savings: 'మొత్తం సిమ్యులేటెడ్ పొదుపు',
    dash_week_income: 'తాజా వారపు ఆదాయం',
    dash_week_savings: 'తాజా వారపు పొదుపు',
    dash_unallocated: 'లక్ష్యాలకు కేటాయించాల్సిన మొత్తం',
    dash_allocated_goals: 'లక్ష్యాలలో ఉన్న మొత్తం',
    dash_income_chart: 'వారపు ఆదాయం',
    dash_savings_chart: 'వారపు పొదుపు',
    dash_recent_activity: 'తాజా కార్యకలాపాలు',
    dash_recent_notifications: 'నోటిఫికేషన్లు',
    dash_view_all: 'అన్నీ చూడండి',
    dash_empty_title: 'ఇంకా వారపు రికార్డులు లేవు',
    dash_empty_desc: 'మొదటి వారపు ఆదాయాన్ని నమోదు చేసి మీ అనుకూల పొదుపు సూచనను పొందండి.',
    dash_pending_title: 'పొదుపు సూచన సిద్ధంగా ఉంది',
    dash_pending_desc: 'మీ {income} ({source}) ఆదాయానికి {suggested} పొదుపు సూచించబడింది. అంగీకరించవచ్చు, మార్చవచ్చు లేదా వదిలేయవచ్చు.',
    dash_all_simulated: 'సిమ్యులేటెడ్ మొత్తాలు',
    dash_no_activity: 'ఇంకా కార్యకలాపాలు నమోదు కాలేదు.',
    dash_no_notifications: 'కొత్త నోటిఫికేషన్లు లేవు.',

    inc_title: 'వారపు ఆదాయ నమోదు',
    inc_subtitle: 'టైప్ చేసి లేదా మాట్లాడి మీ వారపు ఆదాయాన్ని నమోదు చేయండి.',
    inc_voice_instruction: 'మీ వారపు ఆదాయాన్ని రూపాయలలో నమోదు చేయండి, ఆదాయ వనరు మరియు వర్గాన్ని ఎంచుకుని సేవ్ చేయండి.',
    inc_form_add: 'కొత్త ఆదాయం నమోదు',
    inc_form_edit: 'ఆదాయ రికార్డు సవరించు',
    inc_amount: 'వారపు ఆదాయం (₹)',
    inc_amount_placeholder: 'ఉదా., 5000',
    inc_source: 'ఆదాయ వనరు',
    inc_source_custom: 'ఇతర వనరు పేరు',
    inc_week_date: 'వారపు తేదీ',
    inc_category: 'ఆదాయ వర్గం',
    inc_cat_low: 'తక్కువ',
    inc_cat_medium: 'మధ్యస్థం',
    inc_cat_high: 'ఎక్కువ',
    inc_cat_auto_hint: 'మొత్తం ఆధారంగా ఎంపిక చేయబడింది. కావాలంటే మార్చుకోవచ్చు.',
    inc_notes: 'గమనికలు (ఐచ్ఛికం)',
    inc_notes_placeholder: 'ఉదా., పండుగ బోనస్, వర్షం వల్ల తక్కువ ఆర్డర్లు',
    inc_save_btn: 'సేవ్ & సూచన పొందండి',
    inc_update_btn: 'అప్‌డేట్ చేయండి',
    inc_cancel_edit: 'రద్దు చేయండి',
    inc_history_title: 'నమోదు చేసిన వారపు ఆదాయాలు',
    inc_search_placeholder: 'వనరు లేదా గమనిక వెతకండి...',
    inc_filter_all: 'అన్నీ',
    inc_empty: 'మీ ఫిల్టర్‌కు సరిపోయే ఆదాయ రికార్డులు లేవు.',
    inc_err_amount: 'దయచేసి ₹0 కంటే ఎక్కువ సరైన ఆదాయం నమోదు చేయండి.',
    inc_err_source: 'దయచేసి ఆదాయ వనరును నమోదు చేయండి.',
    inc_err_date: 'దయచేసి సరైన తేదీని ఎంచుకోండి.',
    inc_delete_confirm: 'ఈ ఆదాయ రికార్డును తొలగించాలా? మొత్తాలు వెంటనే మారుతాయి.',
    inc_col_date: 'వారం',
    inc_col_source: 'వనరు',
    inc_col_category: 'వర్గం',
    inc_col_amount: 'మొత్తం',
    inc_col_actions: 'చర్యలు',

    src_delivery: 'డెలివరీ & రైడ్-షేర్',
    src_freelance: 'ఫ్రీలాన్స్ & గిగ్ పని',
    src_retail: 'చిన్న దుకాణం / చిల్లర',
    src_repair: 'మరమ్మత్తు పనులు',
    src_tutoring: 'ట్యూషన్ & తరగతులు',
    src_agriculture: 'వ్యవసాయం / సీజనల్ పని',
    src_other: 'ఇతర',

    eng_title: 'అనుకూల పొదుపు ఇంజిన్',
    eng_subtitle: 'మీ వారపు ఆదాయానికి మరియు గత చరిత్రకు అనుగుణంగా సరళమైన పొదుపు సూచనలు.',
    eng_active_heading: 'ప్రస్తుత పొదుపు సూచన',
    eng_no_pending_title: 'పెండింగ్ సూచన లేదు',
    eng_no_pending_desc: 'కొత్త సూచన కోసం వారపు ఆదాయాన్ని నమోదు చేయండి లేదా క్రింది కాలిక్యులేటర్‌లో పరీక్షించండి.',
    eng_log_income_cta: 'వారపు ఆదాయం నమోదు',
    eng_class_lean: 'తక్కువ ఆదాయ వారం',
    eng_class_steady: 'సాధారణ వారం',
    eng_class_strong: 'మంచి ఆదాయ వారం',
    eng_suggested_label: 'సూచించిన సిమ్యులేటెడ్ పొదుపు',
    eng_of_income: '{income} లో {rate}%',
    eng_why_heading: 'ఈ మొత్తం ఎందుకు సూచించబడింది',
    eng_reason_base: '{income} ఆదాయానికి ప్రాథమిక సూచన {base}.',
    eng_reason_lean_hist: 'మీ గత {count} వారాల సగటు {avg}. ఈ వారం తక్కువగా ఉన్నందున సూచనను 25% తగ్గించాము.',
    eng_reason_strong_hist: 'మీ గత {count} వారాల సగటు {avg}. ఇది మంచి ఆదాయ వారం కాబట్టి కొంచెం ఎక్కువ పొదుపు సూచించాము.',
    eng_reason_steady_hist: 'ఈ వారం మీ {count} వారాల సగటు {avg} కు దగ్గరగా ఉంది.',
    eng_reason_no_hist_lean: 'ఇది తక్కువ ఆదాయ వారం. తక్కువగా పొదుపు చేయండి లేదా వదిలేయండి.',
    eng_reason_no_hist_steady: 'సాధారణ ఆదాయ వారంలో సుమారు 10% సులభంగా పొదుపు చేయవచ్చు.',
    eng_reason_no_hist_strong: 'ఎక్కువ ఆదాయం వచ్చినప్పుడు తక్కువ వారాల కోసం కొంచెం ఎక్కువ పక్కన పెట్టండి.',
    eng_never_forced: 'పొదుపు ఎప్పుడూ బలవంతం కాదు. అవసరాలకు సరిపోయేంత ఉంచుకోండి.',
    eng_assign_goal: 'ఐచ్ఛికం: లక్ష్యానికి కేటాయించండి',
    eng_assign_none: 'సాధారణ సిమ్యులేటెడ్ పొదుపులో ఉంచండి',
    eng_accept_btn: 'అంగీకరించండి',
    eng_modify_btn: 'మొత్తం మార్చండి',
    eng_modify_label: 'మీరు పొదుపు చేయాలనుకుంటున్న మొత్తం (₹)',
    eng_confirm_modified_btn: 'మార్చిన మొత్తాన్ని నిర్ధారించండి',
    eng_skip_btn: 'ఈ వారం వదిలేయండి',
    eng_skip_note: 'తక్కువ ఆదాయ వారంలో వదిలేసినా ఎటువంటి జరిమానా లేదు.',
    eng_sim_heading: 'ఏదైనా మొత్తాన్ని పరీక్షించండి',
    eng_sim_desc: 'వేరే వారపు ఆదాయానికి పొదుపు సూచన ఎలా మారుతుందో చూడండి.',
    eng_sim_input_label: 'వారపు ఆదాయం పరీక్ష (₹)',
    eng_sim_try_preset: 'ఉదాహరణలు',
    eng_table_heading: 'నమూనా సూచన పట్టిక',
    eng_table_income: 'వారపు ఆదాయం',
    eng_table_suggested: 'సూచించిన పొదుపు',
    eng_table_share: 'శాతం',
    eng_table_week_type: 'వారం రకం',
    eng_tier_lean: 'తక్కువ',
    eng_tier_steady: 'సాధారణ',
    eng_tier_strong: 'మంచిది',
    eng_decisions_heading: 'తాజా పొదుపు నిర్ణయాలు',
    eng_action_accepted: 'అంగీకరించారు',
    eng_action_modified: 'మార్చారు',
    eng_action_skipped: 'వదిలేశారు',
    eng_err_custom_amt: '₹0 నుండి మీ వారపు ఆదాయం లోపల మొత్తం నమోదు చేయండి.',

    goals_title: 'పొదుపు లక్ష్యాలు',
    goals_subtitle: 'మీ సిమ్యులేటెడ్ పొదుపును లక్ష్యాల వారీగా నిర్వహించండి. పురోగతి శాతం మరియు సంఖ్యలలో కనిపిస్తుంది.',
    goals_create_btn: 'కొత్త లక్ష్యం',
    goals_edit_title: 'లక్ష్యం సవరించు',
    goals_create_title: 'కొత్త లక్ష్యం సృష్టించండి',
    goals_name_label: 'లక్ష్యం పేరు',
    goals_name_placeholder: 'ఉదా., కొత్త కుట్టు మిషన్',
    goals_target_label: 'లక్ష్య మొత్తం (₹)',
    goals_icon_label: 'గుర్తు',
    goals_desc_label: 'గమనిక (ఐచ్ఛికం)',
    goals_save_btn: 'లక్ష్యం సేవ్ చేయండి',
    goals_add_money_btn: 'పొదుపు జతచేయండి',
    goals_contrib_title: 'లక్ష్యానికి సిమ్యులేటెడ్ పొదుపు జతచేయండి',
    goals_contrib_amount: 'జతచేసే మొత్తం (₹)',
    goals_contrib_note: 'గమనిక (ఐచ్ఛికం)',
    goals_contrib_submit: 'నిర్ధారించండి',
    goals_contrib_available: 'అందుబాటులో ఉన్న సిమ్యులేటెడ్ పొదుపు: {amount}',
    goals_reached_label: '{percent} పూర్తయింది',
    goals_saved_of: '{target} లో {saved}',
    goals_remaining: 'ఇంకా {amount} మిగిలి ఉంది',
    goals_complete_text: 'లక్ష్యం పూర్తయింది',
    goals_history_title: 'కేటాయింపుల చరిత్ర',
    goals_history_empty: 'ఇంకా కేటాయింపులు నమోదు కాలేదు.',
    goals_delete_confirm: 'ఈ లక్ష్యాన్ని తొలగించాలా? దానిలోని మొత్తం తిరిగి సాధారణ సిమ్యులేటెడ్ పొదుపులోకి వస్తుంది.',
    goals_err_name: 'దయచేసి లక్ష్యం పేరు నమోదు చేయండి.',
    goals_err_target: 'దయచేసి ₹0 కంటే ఎక్కువ లక్ష్య మొత్తం నమోదు చేయండి.',
    goals_err_contrib: 'దయచేసి ₹0 కంటే ఎక్కువ మొత్తం నమోదు చేయండి.',
    goals_err_exceeds: 'అందుబాటులో ఉన్న మొత్తం ({available}) కంటే ఎక్కువ నమోదు చేశారు.',
    goal_emergency: 'అత్యవసర నిధి',
    goal_education: 'విద్య',
    goal_medical: 'వైద్య ఖర్చులు',
    goal_vehicle: 'వాహనం',
    goal_personal: 'వ్యక్తిగత లక్ష్యాలు',
    goals_summary_total: 'మొత్తం సిమ్యులేటెడ్ పొదుపు',
    goals_summary_allocated: 'లక్ష్యాలలో కేటాయించినది',
    goals_summary_unallocated: 'అందుబాటులో ఉన్నది',

    ana_title: 'చరిత్ర & విశ్లేషణ',
    ana_subtitle: 'వారపు ఆదాయం మరియు పొదుపు పోలికలను, పూర్తి చరిత్రను పరిశీలించండి.',
    ana_avg_income: 'సగటు వారపు ఆదాయం',
    ana_avg_savings: 'సగటు వారపు పొదుపు',
    ana_highest_week: 'అత్యధిక వారం',
    ana_lowest_week: 'అత్యల్ప వారం',
    ana_savings_rate: 'మొత్తం పొదుపు శాతం',
    ana_week_change: 'గత వారంతో పోలిస్తే',
    ana_comparison_chart: 'వారపు ఆదాయం vs పొదుపు',
    ana_weekly_table: 'వారపు సారాంశం',
    ana_activity_ledger: 'పొదుపు కార్యకలాపాల చరిత్ర',
    ana_filter_action_all: 'అన్ని నిర్ణయాలు',
    ana_empty: 'విశ్లేషణ చూడటానికి కనీసం ఒక వారపు ఆదాయం నమోదు చేయండి.',
    ana_col_week: 'వారం',
    ana_col_income: 'ఆదాయం',
    ana_col_suggested: 'సూచన',
    ana_col_saved: 'పొదుపు',
    ana_col_status: 'నిర్ణయం',

    notif_title: 'నోటిఫికేషన్లు',
    notif_subtitle: 'ఆదాయ నమోదు, పొదుపు సూచనలు, లక్ష్య కేటాయింపులు మరియు వదిలేసిన వారాల సందేశాలు.',
    notif_mark_all: 'అన్నీ చదివినట్లు గుర్తు',
    notif_clear_all: 'అన్నీ తొలగించండి',
    notif_mark_read: 'చదివాను',
    notif_empty: 'నోటిఫికేషన్లు లేవు.',
    notif_income_title: 'వారపు ఆదాయం నమోదైంది',
    notif_income_msg: '{source} నుండి {amount} నమోదైంది.',
    notif_suggestion_title: 'పొదుపు సూచన సిద్ధంగా ఉంది',
    notif_suggestion_msg: 'మీ {income} వారానికి {suggested} సూచించాము.',
    notif_goal_title: 'పొదుపు లక్ష్యం అప్‌డేట్ అయింది',
    notif_goal_msg: '{goal} కు {amount} కేటాయించాము.',
    notif_skip_title: 'తక్కువ ఆదాయ వారం వదిలేశారు — పర్వాలేదు',
    notif_skip_msg: 'మీ {amount} వారంలో ఎటువంటి పొదుపు కోత లేదు.',

    lit_title: 'ఆర్థిక అవగాహన సూచనలు',
    lit_subtitle: 'మారుతూ ఉండే ఆదాయం ఉన్న కార్మికులకు సులభమైన పొదుపు అలవాట్లు.',
    lit_tip1_title: 'స్థిర మొత్తం కంటే అలవాటు ముఖ్యం',
    lit_tip1_body: 'ప్రతి వారం ఒకే మొత్తం పొదుపు చేయడం కష్టం. ఆదాయానికి అనుగుణంగా శాతం ప్రకారం పొదుపు చేయడం సులభం.',
    lit_tip1_action: 'తక్కువ వారాల్లో 5%, మంచి వారాల్లో 12% నుండి 15% ప్రయత్నించండి.',
    lit_tip2_title: 'మంచి వారాల పొదుపు కష్ట సమయాల్లో ఆదుకుంటుంది',
    lit_tip2_body: 'పండుగలు లేదా ఎక్కువ డిమాండ్ ఉన్నప్పుడు కొంచెం ఎక్కువ పక్కన పెడితే, పని తగ్గిన వారాల్లో నిశ్చింతగా ఉండవచ్చు.',
    lit_tip2_action: 'ప్రతి వారపు నమోదు తర్వాత మీ సగటును గమనించండి.',
    lit_tip3_title: 'అత్యవసర నిధిని చిన్నగా మొదలుపెట్టండి',
    lit_tip3_body: 'అత్యవసర నిధి ఉంటే మందులు, మరమ్మత్తుల కోసం ఎక్కువ వడ్డీకి అప్పు చేయాల్సిన అవసరం ఉండదు.',
    lit_tip3_action: 'మొదట ఒక వారపు ఖర్చులను, తర్వాత నాలుగు వారాల ఖర్చులను లక్ష్యంగా పెట్టుకోండి.',
    lit_tip4_title: 'సులభమైన వారపు బడ్జెట్',
    lit_tip4_body: 'ఆదాయం రాగానే మూడు భాగాలుగా చూడండి: ముఖ్యమైన ఖర్చులు, వచ్చే వారానికి బఫర్, మరియు అనుకూల పొదుపు.',
    lit_tip4_action: 'మొదట అవసరాలకే ప్రాధాన్యత ఇవ్వండి.',
    lit_split_title: 'వారపు విభజన అంచనా',
    lit_split_desc: 'ఏదైనా వారపు ఆదాయాన్ని మూడు భాగాలుగా ఎలా చూడవచ్చో పరీక్షించండి (ఉదాహరణ మాత్రమే).',
    lit_split_income: 'వారపు ఆదాయం (₹)',
    lit_split_essentials: 'అవసరాలు (సుమారు 70%)',
    lit_split_buffer: 'బఫర్ (సుమారు 20%)',
    lit_split_savings: 'అనుకూల పొదుపు సూచన',
    lit_read_tip: 'వినండి',

    prof_title: 'ప్రొఫైల్ & సెట్టింగ్స్',
    prof_subtitle: 'మీ ఖాతా వివరాలు, భాష, వాయిస్ సహాయం మరియు డెమో డేటాను నిర్వహించండి.',
    prof_details_heading: 'ఖాతా వివరాలు',
    prof_location: 'నగరం / ప్రాంతం',
    prof_location_placeholder: 'ఉదా., హైదరాబాద్, తెలంగాణ',
    prof_save_btn: 'మార్పులు సేవ్ చేయండి',
    prof_demo_badge: 'డెమో ఖాతా · సిమ్యులేటెడ్',
    prof_data_heading: 'డెమో డేటా నిర్వహణ',
    prof_data_desc: 'డేటా అంతా మీ బ్రౌజర్‌లో సేవ్ అవుతుంది. రీసెట్ చేస్తే 6 నమూనా వారాలు మళ్లీ వస్తాయి.',
    prof_reset_demo: 'నమూనా డేటా రీసెట్',
    prof_clear_all: 'అన్ని డేటా తొలగించు',
    prof_reset_confirm: 'ప్రస్తుత డేటా స్థానంలో 6 నమూనా వారాలను పునరుద్ధరించాలా?',
    prof_clear_confirm: 'అన్ని ఆదాయ, పొదుపు, లక్ష్య వివరాలను తొలగించాలా?',
    prof_logout_btn: 'లాగ్ అవుట్',
    prof_voice_test: 'వాయిస్ పరీక్షించండి',
    prof_voice_sample: 'ఫిన్‌సేవ్‌కు స్వాగతం. తెలివిగా పొదుపు చేయండి. మీ ఆదాయానికి అనుగుణంగా పొదుపు చేయండి.',

    btn_edit: 'సవరించు',
    btn_delete: 'తొలగించు',
    btn_cancel: 'రద్దు',
    btn_confirm: 'నిర్ధారించు',
    btn_close: 'మూసివేయి',
    btn_save: 'సేవ్',
    toast_income_added: 'వారపు ఆదాయం నమోదైంది, సూచన సిద్ధమైంది.',
    toast_income_updated: 'ఆదాయ రికార్డు అప్‌డేట్ అయింది.',
    toast_income_deleted: 'ఆదాయ రికార్డు తొలగించబడింది.',
    toast_savings_accepted: 'సిమ్యులేటెడ్ పొదుపు జతచేయబడింది.',
    toast_savings_modified: 'మీరు ఎంచుకున్న పొదుపు నమోదైంది.',
    toast_savings_skipped: 'ఈ వారం వదిలేశారు. ఎటువంటి కోత లేదు.',
    toast_goal_created: 'పొదుపు లక్ష్యం సృష్టించబడింది.',
    toast_goal_updated: 'పొదుపు లక్ష్యం అప్‌డేట్ అయింది.',
    toast_goal_deleted: 'పొదుపు లక్ష్యం తొలగించబడింది.',
    toast_contrib_added: 'లక్ష్యానికి పొదుపు జతచేయబడింది.',
    toast_contrib_removed: 'కేటాయింపు రద్దు చేసి బ్యాలెన్స్‌కు తిరిగి జతచేసాము.',
    toast_profile_saved: 'ప్రొఫైల్ అప్‌డేట్ అయింది.',
    toast_demo_reset: 'నమూనా డేటా పునరుద్ధరించబడింది.',
    toast_data_cleared: 'అన్ని డేటా తొలగించబడింది.',
  },

  hi: {
    appName: 'FinSave',
    tagline: 'समझदारी से बचत करें। अपनी कमाई के अनुसार बचत करें।',
    simulatedNotice: 'यहाँ दिखाए गए सभी बैलेंस और बचत केवल डेमो के लिए सिम्युलेटेड हैं। कोई असली पैसा ट्रांसफर नहीं होता और बैंक जानकारी नहीं ली जाती।',
    simulatedShort: 'सिम्युलेटेड बैलेंस',
    illustrativeNote: 'ये राशियाँ केवल उदाहरण के लिए हैं, वित्तीय सलाह नहीं हैं।',

    nav_dashboard: 'डैशबोर्ड',
    nav_income: 'साप्ताहिक आय',
    nav_engine: 'अनुकूल बचत',
    nav_goals: 'बचत लक्ष्य',
    nav_analytics: 'इतिहास और विश्लेषण',
    nav_notifications: 'सूचनाएँ',
    nav_literacy: 'वित्तीय सुझाव',
    nav_profile: 'प्रोफ़ाइल',
    nav_logout: 'लॉग आउट',

    lang_en: 'English',
    lang_te: 'తెలుగు',
    lang_hi: 'हिन्दी',
    language_label: 'भाषा',

    auth_welcome_title: 'आपकी साप्ताहिक कमाई के हिसाब से लचीली बचत',
    auth_welcome_sub: 'हर सप्ताह अपनी आय दर्ज करें, अच्छी या कम कमाई वाले हफ्तों के अनुसार बचत सुझाव पाएं और अपने लक्ष्य तय करें।',
    auth_login_tab: 'लॉग इन',
    auth_signup_tab: 'खाता बनाएँ',
    auth_name: 'पूरा नाम',
    auth_name_placeholder: 'उदा., रवि कुमार',
    auth_email: 'ईमेल पता',
    auth_email_placeholder: 'you@example.com',
    auth_password: 'पासवर्ड',
    auth_password_placeholder: 'कम से कम 4 अक्षर',
    auth_occupation: 'काम का प्रकार',
    auth_occupation_placeholder: 'उदा., डिलीवरी, कारीगर, ट्यूटर',
    auth_login_btn: 'लॉग इन करें',
    auth_signup_btn: 'खाता बनाएँ',
    auth_demo_btn: 'डेमो खाते से प्रवेश करें',
    auth_demo_note: 'बैंक विवरण या साइनअप की ज़रूरत नहीं। 6 नमूना हफ्तों का डेटा पहले से मौजूद है।',
    auth_local_security: 'लोकल डेमो मोड · डेटा आपके ब्राउज़र में सुरक्षित रहता है।',
    auth_err_required: 'कृपया सभी आवश्यक जानकारी भरें।',
    auth_err_email: 'कृपया सही ईमेल पता दर्ज करें।',
    auth_err_password: 'पासवर्ड कम से कम 4 अक्षरों का होना चाहिए।',
    auth_err_invalid: 'ईमेल या पासवर्ड मेल नहीं खाता। डेमो खाते से प्रवेश करें।',
    auth_err_exists: 'इस ईमेल से पहले से खाता मौजूद है। कृपया लॉग इन करें।',
    auth_photo_caption: 'अच्छे हफ्ते में थोड़ा ज़्यादा बचाएँ, कम कमाई में निश्चिंत रहें।',
    auth_photo_sub: 'कोई ज़बरदस्ती कटौती नहीं · कोई बैंक लिंकिंग नहीं · सिम्युलेटेड डेमो',

    voice_read_aloud: 'सुनें',
    voice_stop_reading: 'रोकें',
    voice_input_start: 'बोलकर भरें',
    voice_input_stop: 'सुनना रोकें',
    voice_listening: 'आपकी साप्ताहिक आय सुनी जा रही है...',
    voice_unsupported: 'इस ब्राउज़र में वॉयस इनपुट उपलब्ध नहीं है। कृपया टाइप करें।',
    voice_heard: 'सुना गया',
    voice_no_number: 'कोई संख्या नहीं मिली। कृपया फिर से बोलें या टाइप करें।',
    voice_tts_unsupported: 'इस ब्राउज़र में बोलकर सुनाने की सुविधा उपलब्ध नहीं है।',

    dash_title: 'डैशबोर्ड',
    dash_greeting: 'स्वागत है, {name}',
    dash_quick_checkin: 'आय दर्ज करें',
    dash_review_suggestion: 'सुझाव देखें',
    dash_total_income: 'कुल सिम्युलेटेड आय',
    dash_total_savings: 'कुल सिम्युलेटेड बचत',
    dash_week_income: 'ताज़ा साप्ताहिक आय',
    dash_week_savings: 'ताज़ा साप्ताहिक बचत',
    dash_unallocated: 'लक्ष्यों के लिए उपलब्ध',
    dash_allocated_goals: 'लक्ष्यों में आवंटित',
    dash_income_chart: 'साप्ताहिक आय',
    dash_savings_chart: 'साप्ताहिक बचत',
    dash_recent_activity: 'हाल की गतिविधियाँ',
    dash_recent_notifications: 'सूचनाएँ',
    dash_view_all: 'सभी देखें',
    dash_empty_title: 'अभी कोई रिकॉर्ड नहीं है',
    dash_empty_desc: 'पहला अनुकूल बचत सुझाव पाने के लिए साप्ताहिक आय दर्ज करें।',
    dash_pending_title: 'बचत सुझाव तैयार है',
    dash_pending_desc: 'आपकी {income} ({source}) आय पर {suggested} बचत का सुझाव है। स्वीकार करें, बदलें या छोड़ दें।',
    dash_all_simulated: 'सिम्युलेटेड राशि',
    dash_no_activity: 'अभी कोई गतिविधि दर्ज नहीं है।',
    dash_no_notifications: 'कोई नई सूचना नहीं है।',

    inc_title: 'साप्ताहिक आय चेक-इन',
    inc_subtitle: 'टाइप करके या बोलकर किसी भी सप्ताह की आय दर्ज करें। सेव करते ही अनुकूल बचत सुझाव मिलेगा।',
    inc_voice_instruction: 'अपनी साप्ताहिक आय रुपये में दर्ज करें, स्रोत और श्रेणी चुनें, और बचत सुझाव देखने के लिए सेव करें।',
    inc_form_add: 'साप्ताहिक आय जोड़ें',
    inc_form_edit: 'आय रिकॉर्ड बदलें',
    inc_amount: 'साप्ताहिक आय राशि (₹)',
    inc_amount_placeholder: 'उदा., 5000',
    inc_source: 'आय का स्रोत',
    inc_source_custom: 'अन्य स्रोत लिखें',
    inc_week_date: 'सप्ताह की तारीख',
    inc_category: 'आय श्रेणी',
    inc_cat_low: 'कम',
    inc_cat_medium: 'मध्यम',
    inc_cat_high: 'ज़्यादा',
    inc_cat_auto_hint: 'राशि के आधार पर चुना गया। आप इसे बदल सकते हैं।',
    inc_notes: 'नोट्स (वैकल्पिक)',
    inc_notes_placeholder: 'उदा., त्योहार बोनस, बारिश के कारण कम काम',
    inc_save_btn: 'सेव करें और सुझाव पाएं',
    inc_update_btn: 'अपडेट करें',
    inc_cancel_edit: 'रद्द करें',
    inc_history_title: 'दर्ज साप्ताहिक आय',
    inc_search_placeholder: 'स्रोत या नोट्स खोजें...',
    inc_filter_all: 'सभी',
    inc_empty: 'फ़िल्टर से मेल खाने वाला कोई रिकॉर्ड नहीं मिला।',
    inc_err_amount: 'कृपया ₹0 से अधिक की सही आय दर्ज करें।',
    inc_err_source: 'कृपया आय का स्रोत लिखें।',
    inc_err_date: 'कृपया सही तारीख चुनें।',
    inc_delete_confirm: 'क्या यह आय रिकॉर्ड हटाना है? कुल राशि तुरंत अपडेट होगी।',
    inc_col_date: 'सप्ताह',
    inc_col_source: 'स्रोत',
    inc_col_category: 'श्रेणी',
    inc_col_amount: 'राशि',
    inc_col_actions: 'कार्रवाई',

    src_delivery: 'डिलीवरी और राइड-शेयर',
    src_freelance: 'फ्रीलांस और गिग काम',
    src_retail: 'छोटी दुकान / व्यापार',
    src_repair: 'मरम्मत का काम',
    src_tutoring: 'ट्यूशन और पढ़ाई',
    src_agriculture: 'खेती / मौसमी काम',
    src_other: 'अन्य',

    eng_title: 'अनुकूल बचत इंजन',
    eng_subtitle: 'आपकी हर हफ्ते की आय और पिछले रिकॉर्ड के आधार पर लचीले बचत सुझाव। बचत हमेशा वैकल्पिक है।',
    eng_active_heading: 'वर्तमान बचत सुझाव',
    eng_no_pending_title: 'कोई लंबित सुझाव नहीं',
    eng_no_pending_desc: 'नया सुझाव पाने के लिए साप्ताहिक आय दर्ज करें या नीचे किसी भी राशि को परखें।',
    eng_log_income_cta: 'आय दर्ज करें',
    eng_class_lean: 'कम आय वाला सप्ताह',
    eng_class_steady: 'सामान्य सप्ताह',
    eng_class_strong: 'अच्छी आय वाला सप्ताह',
    eng_suggested_label: 'सुझाई गई सिम्युलेटेड बचत',
    eng_of_income: '{income} का {rate}%',
    eng_why_heading: 'यह राशि क्यों सुझाई गई',
    eng_reason_base: '{income} के लिए सामान्य नियम {base} का सुझाव देता है।',
    eng_reason_lean_hist: 'आपका {count} हफ्तों का औसत {avg} है। यह सप्ताह कम है, इसलिए सुझाव 25% कम किया गया है।',
    eng_reason_strong_hist: 'आपका {count} हफ्तों का औसत {avg} है। अच्छी कमाई होने से थोड़ा ज़्यादा बचत का सुझाव है।',
    eng_reason_steady_hist: 'यह सप्ताह आपके {count} हफ्तों के औसत {avg} के करीब है।',
    eng_reason_no_hist_lean: 'यह कम कमाई का सप्ताह है। कम बचत करें या चाहें तो छोड़ दें।',
    eng_reason_no_hist_steady: 'सामान्य कमाई वाले हफ्ते में लगभग 10% आराम से बचाया जा सकता है।',
    eng_reason_no_hist_strong: 'अच्छी कमाई वाले हफ्ते में कम कमाई के दिनों के लिए कुछ ज़्यादा बचाएँ।',
    eng_never_forced: 'बचत कभी ज़रूरी नहीं है। ज़रूरी खर्चों का पैसा कभी न रोकें।',
    eng_assign_goal: 'वैकल्पिक: सीधे किसी लक्ष्य में जोड़ें',
    eng_assign_none: 'सिम्युलेटेड बचत में उपलब्ध रखें',
    eng_accept_btn: 'सुझाव स्वीकार करें',
    eng_modify_btn: 'राशि बदलें',
    eng_modify_label: 'आपकी चुनी सिम्युलेटेड बचत राशि (₹)',
    eng_confirm_modified_btn: 'बदली राशि पक्की करें',
    eng_skip_btn: 'इस सप्ताह छोड़ दें',
    eng_skip_note: 'कम कमाई के सप्ताह में छोड़ने पर कोई दंड नहीं है।',
    eng_sim_heading: 'कोई भी आय परखें',
    eng_sim_desc: 'अलग-अलग कमाई के लिए अनुकूल बचत सुझाव का तुरंत अनुमान देखें।',
    eng_sim_input_label: 'परीक्षण साप्ताहिक आय (₹)',
    eng_sim_try_preset: 'उदाहरण चुनें',
    eng_table_heading: 'उदाहरण संदर्भ तालिका',
    eng_table_income: 'साप्ताहिक आय',
    eng_table_suggested: 'सुझाई गई बचत',
    eng_table_share: 'हिस्सा',
    eng_table_week_type: 'सप्ताह प्रकार',
    eng_tier_lean: 'कम',
    eng_tier_steady: 'सामान्य',
    eng_tier_strong: 'अच्छा',
    eng_decisions_heading: 'हाल के बचत निर्णय',
    eng_action_accepted: 'स्वीकार',
    eng_action_modified: 'संशोधित',
    eng_action_skipped: 'छोड़ा गया',
    eng_err_custom_amt: '₹0 से आपकी साप्ताहिक आय के बीच की राशि दर्ज करें।',

    goals_title: 'बचत लक्ष्य',
    goals_subtitle: 'अपनी सिम्युलेटेड बचत को प्राथमिकताओं में बाँटें। प्रगति स्पष्ट प्रतिशत और संख्याओं में दिखती है।',
    goals_create_btn: 'नया लक्ष्य',
    goals_edit_title: 'लक्ष्य बदलें',
    goals_create_title: 'नया लक्ष्य बनाएँ',
    goals_name_label: 'लक्ष्य का नाम',
    goals_name_placeholder: 'उदा., नई सिलाई मशीन',
    goals_target_label: 'लक्ष्य राशि (₹)',
    goals_icon_label: 'चिह्न',
    goals_desc_label: 'टिप्पणी (वैकल्पिक)',
    goals_save_btn: 'लक्ष्य सेव करें',
    goals_add_money_btn: 'बचत जोड़ें',
    goals_contrib_title: 'लक्ष्य में सिम्युलेटेड बचत जोड़ें',
    goals_contrib_amount: 'योगदान राशि (₹)',
    goals_contrib_note: 'नोट (वैकल्पिक)',
    goals_contrib_submit: 'योगदान पक्का करें',
    goals_contrib_available: 'उपलब्ध सिम्युलेटेड बचत: {amount}',
    goals_reached_label: '{percent} पूरा',
    goals_saved_of: '{target} में से {saved}',
    goals_remaining: '{amount} बाकी',
    goals_complete_text: 'लक्ष्य पूरा हुआ',
    goals_history_title: 'योगदान इतिहास',
    goals_history_empty: 'अभी कोई योगदान दर्ज नहीं है।',
    goals_delete_confirm: 'क्या यह लक्ष्य हटाना है? इसकी राशि उपलब्ध सिम्युलेटेड बचत में लौट जाएगी।',
    goals_err_name: 'कृपया लक्ष्य का नाम दर्ज करें।',
    goals_err_target: 'कृपया ₹0 से अधिक लक्ष्य राशि दर्ज करें।',
    goals_err_contrib: 'कृपया ₹0 से अधिक राशि दर्ज करें।',
    goals_err_exceeds: 'राशि उपलब्ध सिम्युलेटेड बचत ({available}) से अधिक है।',
    goal_emergency: 'आपातकालीन निधि',
    goal_education: 'शिक्षा',
    goal_medical: 'चिकित्सा खर्च',
    goal_vehicle: 'वाहन',
    goal_personal: 'व्यक्तिगत लक्ष्य',
    goals_summary_total: 'कुल सिम्युलेटेड बचत',
    goals_summary_allocated: 'लक्ष्यों में आवंटित',
    goals_summary_unallocated: 'उपलब्ध शेष',

    ana_title: 'इतिहास और विश्लेषण',
    ana_subtitle: 'साप्ताहिक रुझान देखें, आय और बचत की तुलना करें और हर गतिविधि जाँचें।',
    ana_avg_income: 'औसत साप्ताहिक आय',
    ana_avg_savings: 'औसत साप्ताहिक बचत',
    ana_highest_week: 'सबसे अधिक सप्ताह',
    ana_lowest_week: 'सबसे कम सप्ताह',
    ana_savings_rate: 'कुल बचत दर',
    ana_week_change: 'पिछले सप्ताह की तुलना में',
    ana_comparison_chart: 'साप्ताहिक आय बनाम बचत',
    ana_weekly_table: 'साप्ताहिक सारांश',
    ana_activity_ledger: 'बचत गतिविधि इतिहास',
    ana_filter_action_all: 'सभी निर्णय',
    ana_empty: 'विश्लेषण देखने के लिए कम से कम एक रिकॉर्ड जोड़ें।',
    ana_col_week: 'सप्ताह',
    ana_col_income: 'आय',
    ana_col_suggested: 'सुझाव',
    ana_col_saved: 'बचत',
    ana_col_status: 'निर्णय',

    notif_title: 'सूचनाएँ',
    notif_subtitle: 'दर्ज आय, बचत सुझाव, लक्ष्य योगदान और छोड़े गए सप्ताहों की सूचनाएँ।',
    notif_mark_all: 'सभी पढ़ा हुआ चिह्नित करें',
    notif_clear_all: 'सभी हटाएँ',
    notif_mark_read: 'पढ़ा हुआ',
    notif_empty: 'कोई सूचना नहीं है।',
    notif_income_title: 'साप्ताहिक आय दर्ज हुई',
    notif_income_msg: '{source} से {amount} दर्ज किया गया।',
    notif_suggestion_title: 'बचत सुझाव तैयार है',
    notif_suggestion_msg: 'आपकी {income} आय के लिए {suggested} का सुझाव है।',
    notif_goal_title: 'बचत लक्ष्य अपडेट हुआ',
    notif_goal_msg: '{goal} में {amount} जोड़े गए।',
    notif_skip_title: 'कम आय का सप्ताह छोड़ा — कोई बात नहीं',
    notif_skip_msg: 'आपके {amount} सप्ताह में कोई बचत नहीं काटी गई।',

    lit_title: 'वित्तीय समझ के सुझाव',
    lit_subtitle: 'अनिश्चित आय वाले कामगारों के लिए सरल और उपयोगी बचत आदतें।',
    lit_tip1_title: 'निश्चित राशि नहीं, आदत बनाएँ',
    lit_tip1_body: 'हर हफ्ते एक जैसी राशि बचाना मुश्किल है। अपनी कमाई के प्रतिशत से बचत करना ज़्यादा आसान और सुरक्षित है।',
    lit_tip1_action: 'कम कमाई के हफ्तों में 5% और अच्छे हफ्तों में 12% से 15% तक प्रयास करें।',
    lit_tip2_title: 'अच्छे हफ्ते कम हफ्तों की मदद करते हैं',
    lit_tip2_body: 'त्योहार या व्यस्त मौसम में कमाई बढ़ने पर थोड़ा ज़्यादा बचाना कठिन दिनों में बड़ी राहत देता है।',
    lit_tip2_action: 'हर एंट्री के बाद अपने औसत को देखकर अच्छे हफ्ते पहचानें।',
    lit_tip3_title: 'आपातकालीन निधि की छोटी शुरुआत करें',
    lit_tip3_body: 'इमरजेंसी फंड अचानक आई बीमारी या मरम्मत में महंगे कर्ज से बचाता है। ₹100 से भी शुरुआत मायने रखती है।',
    lit_tip3_action: 'पहले एक हफ्ते के खर्च जितना लक्ष्य रखें, फिर धीरे-धीरे बढ़ाएँ।',
    lit_tip4_title: 'आसान साप्ताहिक बजट',
    lit_tip4_body: 'साप्ताहिक कमाई को तीन हिस्सों में बाँटकर देखें: ज़रूरी खर्च, अगले हफ्ते का बफर और लचीली बचत।',
    lit_tip4_action: 'पहले ज़रूरी खर्च पूरा करें, फिर आरामदायक बचत करें।',
    lit_split_title: 'साप्ताहिक विभाजन अनुमान',
    lit_split_desc: 'किसी भी साप्ताहिक आय का तीन-भागों वाला उदाहरण देखें (वित्तीय सलाह नहीं)।',
    lit_split_income: 'साप्ताहिक आय (₹)',
    lit_split_essentials: 'ज़रूरी खर्च (लगभग 70%)',
    lit_split_buffer: 'अल्पकालिक बफर (लगभग 20%)',
    lit_split_savings: 'अनुकूल बचत सुझाव',
    lit_read_tip: 'सुनें',

    prof_title: 'प्रोफ़ाइल और सेटिंग्स',
    prof_subtitle: 'अपनी डेमो प्रोफ़ाइल, भाषा, वॉयस गाइड और नमूना डेटा प्रबंधित करें।',
    prof_details_heading: 'खाता विवरण',
    prof_location: 'शहर / क्षेत्र',
    prof_location_placeholder: 'उदा., जयपुर, राजस्थान',
    prof_save_btn: 'बदलाव सेव करें',
    prof_demo_badge: 'डेमो खाता · सिम्युलेटेड',
    prof_data_heading: 'डेमो डेटा प्रबंधन',
    prof_data_desc: 'सभी रिकॉर्ड आपके ब्राउज़र में सहेजे जाते हैं। रीसेट से 6 नमूना हफ्ते वापस आ जाएंगे।',
    prof_reset_demo: 'नमूना डेटा रीसेट करें',
    prof_clear_all: 'सारा डेटा हटाएँ',
    prof_reset_confirm: 'क्या वर्तमान रिकॉर्ड बदलकर 6 नमूना हफ्ते वापस लाने हैं?',
    prof_clear_confirm: 'क्या सभी आय, बचत, योगदान और सूचनाएँ हटानी हैं?',
    prof_logout_btn: 'लॉग आउट',
    prof_voice_test: 'आवाज़ जाँचें',
    prof_voice_sample: 'फिनसेव में स्वागत है। समझदारी से बचत करें। अपनी कमाई के अनुसार बचत करें।',

    btn_edit: 'बदलें',
    btn_delete: 'हटाएँ',
    btn_cancel: 'रद्द करें',
    btn_confirm: 'पक्का करें',
    btn_close: 'बंद करें',
    btn_save: 'सेव',
    toast_income_added: 'साप्ताहिक आय दर्ज हुई और सुझाव तैयार है।',
    toast_income_updated: 'आय रिकॉर्ड अपडेट हुआ।',
    toast_income_deleted: 'आय रिकॉर्ड हटाया गया।',
    toast_savings_accepted: 'सिम्युलेटेड बचत आपके बैलेंस में जुड़ी।',
    toast_savings_modified: 'आपकी चुनी बचत दर्ज की गई।',
    toast_savings_skipped: 'यह सप्ताह छोड़ा गया। कोई कटौती नहीं हुई।',
    toast_goal_created: 'बचत लक्ष्य बनाया गया।',
    toast_goal_updated: 'बचत लक्ष्य अपडेट हुआ।',
    toast_goal_deleted: 'बचत लक्ष्य हटाया गया।',
    toast_contrib_added: 'लक्ष्य में सिम्युलेटेड योगदान जोड़ा गया।',
    toast_contrib_removed: 'योगदान हटाकर उपलब्ध बैलेंस में लौटाया गया।',
    toast_profile_saved: 'प्रोफ़ाइल अपडेट हुई।',
    toast_demo_reset: 'नमूना डेटा फिर से लोड हुआ।',
    toast_data_cleared: 'सारा डेटा साफ़ कर दिया गया।',
  },
};

export function getGoalDisplayName(
  goal: { nameKey?: string; customName?: string },
  t: Translations
): string {
  if (goal.customName && goal.customName.trim().length > 0) return goal.customName;
  if (goal.nameKey && goal.nameKey in t) {
    return t[goal.nameKey as keyof Translations];
  }
  return t.goal_personal;
}
