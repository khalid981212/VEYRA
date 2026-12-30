import type { Dict } from './ar';

export const en: Dict = {
  brandTag: 'Vehicle rental across the UAE',
  nav: { locations: 'Locations', companies: 'Companies', notifications: 'Notifications', search: 'Browse vehicles', login: 'Sign in', register: 'Create account', logout: 'Sign out', myBookings: 'My bookings', account: 'Account' },
  lang: { switchTo: 'العربية' },
  common: {
    loading: 'Loading…', retry: 'Try again', error: "Couldn't load this", networkError: "Couldn't reach the server", reference: 'Reference',
    any: 'Any', reviews: 'reviews', perDay: '/ day', perHour: '/ hour', from: 'From', seats: 'seats', km: 'km',
    unlimited: 'Unlimited', back: 'Back', next: 'Next', prev: 'Previous', page: 'Page', of: 'of', close: 'Close'
  },
  search: {
    city: 'City', anyCity: 'All cities', type: 'Vehicle type', anyType: 'All types', pickup: 'Pick-up', return: 'Return',
    submit: 'Search', datesHint: 'Times are UAE local time', invalidRange: 'Return must be after pick-up'
  },
  home: {
    offersTitle: 'Offers worth catching', offerEnds: 'Until {d}', offerCta: 'See the offer', couponLabel: 'Code', copied: 'Code copied',
    voicesTitle: 'Heard after the drive', voicesNote: 'From reviews by customers who completed their bookings on the platform',
    faqTitle: 'Before you book', faqText: 'What customers ask most before their first booking.', faqAll: 'All questions',
    heroNew: 'New', heroBadge: 'The UAE vehicle rental platform',
    ctaTitle: 'Ready to hit the road?', ctaText: 'Compare and book from verified UAE rental companies in minutes.', copyCode: 'Copy code', offerSave: 'Save',
    heroTitle: 'Own the road\nin style',
    heroText: 'Compare vehicles from verified rental companies in one place, with clear prices that include VAT — book in a minute, pick up at the branch or get it delivered.',
    explore: 'Explore vehicles', howCta: 'How it works',
    chipVerified: 'Verified companies', chipVerifiedSub: 'Reviewed before listing', chipDelivery: 'Delivered to your door',
    typesTitle: 'What will you drive?',
    howTitle: 'Three steps to the driver’s seat',
    how1: 'Pick a vehicle', how1Text: 'Search by city and dates, then filter by type, price, seats and rating.',
    how2: 'Book and pay securely', how2Text: 'A full price breakdown before you pay: rental, extras, insurance and VAT.',
    how3: 'Get the keys', how3Text: 'At the branch or delivered, with photo-documented checks at pick-up and return.',
    featuredTitle: "This week's picks", viewAll: 'View all', book: 'Book',
    whyTitle: 'Everything your rental needs',
    why1: 'Approved rental companies', why1Text: 'Every company and vehicle is reviewed before it goes live.',
    why2: 'A clear price before you pay', why2Text: 'Rental, extras, insurance and VAT in one breakdown.',
    why3: 'Delivered to your door', why3Text: 'Ask for delivery and collection at your address and track the driver.',
    why4: 'Insurance you understand', why4Text: 'Coverage, excess and exclusions shown before you book.',
    why5: 'Extend from your account', why5Text: 'Extend your booking in one tap when the vehicle is free.',
    why6: 'Support that follows up', why6Text: 'Support tickets tied to your booking until they are closed.',
    citiesTitle: 'Pick up in the city nearest you', cityCta: 'View vehicles',
    appTitle: 'Rivaro Rent in your pocket', appText: 'Book, extend, track your delivery and upload your documents from the app — with instant notifications on every update.', appSoon: 'Coming soon to',
    storiesTitle: 'Stories behind the wheel', storiesAll: 'All articles'
  },
  results: {
    title: 'Available vehicles', count: '{n} vehicles', none: 'No matching vehicles', noneHint: 'Try wider dates or fewer filters.',
    filters: 'Filters', clear: 'Clear filters', brand: 'Brand', category: 'Category', minSeats: 'Min. seats', price: 'Daily price',
    min: 'Min', max: 'Max', airport: 'Airport pick-up', featured: 'Featured only', sort: 'Sort',
    sortDefault: 'Best match', sortPriceAsc: 'Lowest price', sortPriceDesc: 'Highest price', sortRating: 'Top rated', sortNewest: 'Newest',
    total: 'Total', forDuration: 'for {d}', showFilters: 'Filters', apply: 'Apply'
  },
  duration: { days: '{n} days', hours: '{n} hours', and: ', ' },
  vehicle: {
    notFound: 'This vehicle doesn’t exist or is no longer available', overview: 'Overview', specs: 'Specifications', features: 'Features',
    branch: 'Branch & pick-up', hours: 'Opening hours', closed: 'Closed', policies: 'Terms & policies', reviews: 'Reviews',
    noReviews: 'No reviews yet', companyReply: 'Company reply',
    driverAge: 'Minimum driver age: {n}', licenseYears: 'Licence held for at least {n} years', licenseRequired: 'Valid driving licence required',
    noLicense: 'No driving licence needed', mileage: 'Daily mileage: {n} km', mileageUnlimited: 'Unlimited mileage', extraKm: 'Each extra km: {v}',
    deposit: 'Refundable deposit', freeCancel: 'Free cancellation up to {n} hours before pick-up', lateRefund: 'After that, {n}% is refunded',
    noFreeCancel: 'No free cancellation', airportBranch: 'Airport branch', delivery: 'Delivery up to {n} km', instant: 'Instant confirmation',
    manualConfirm: 'Confirmed by the company shortly', minRental: 'Minimum rental: {v}', maxRental: 'Maximum rental: {n} days',
    priceBox: 'Get a price', check: 'Check availability', available: 'Available for these dates', unavailable: 'Not available',
    subtotal: 'Rental', excl: 'before extras and VAT', book: 'Continue to book', loginToBook: 'Sign in to book',
    weekly: 'Weekly', monthly: 'Monthly', daily: 'Daily', hourly: 'Hourly', directions: 'Directions', gallery: 'Photos', by: 'Offered by'
  },
  auth: {
    marketingOptIn: 'Send me offers and news by email (optional)', agreePrefix: 'By creating an account I agree to the', and: ' and the ',
    loginTitle: 'Welcome back', loginText: 'Sign in to manage your bookings.', email: 'Email', password: 'Password',
    submitLogin: 'Sign in', noAccount: 'No account yet?', haveAccount: 'Already have an account?', registerTitle: 'Create account',
    registerText: 'One minute and you’re ready to book.', firstName: 'First name', lastName: 'Last name', phone: 'Phone (optional)',
    submitRegister: 'Create account', passwordHint: 'At least 8 characters', forgot: 'Forgot password?'
  },
  checkout: {
    title: 'Complete your booking', step1: 'Extras', step2: 'Driver details', step3: 'Payment', summary: 'Booking summary',
    changeDates: 'Change dates', noAddons: 'No extras for this vehicle', perRental: 'one-time', perDay: 'per day',
    coupon: 'Promo code', apply: 'Apply', remove: 'Remove', couponApplied: 'Promo code applied',
    driverName: 'Driver name (as on licence)', driverPhone: 'Driver phone', driverEmail: 'Driver email (optional)', driverAge: 'Driver age',
    notes: 'Notes for the company (optional)', payOnline: 'Pay online now', payOnlineText: 'Card, PayPal or Tabby — confirmed as soon as you pay.',
    payBranch: 'Pay at the branch', payBranchText: 'Pay when you collect the vehicle.', rental: 'Rental', addons: 'Extras', discount: 'Discount',
    subtotal: 'Subtotal before VAT', vat: 'VAT {r}%', total: 'Total', deposit: 'Refundable deposit, paid at pick-up',
    agree: "I agree to the company's terms and cancellation policy", submit: 'Confirm booking', submitPay: 'Confirm and pay',
    licenseNote: 'Bring your original driving licence and ID at pick-up.', minAge: 'Minimum age: {n}', quoteError: "Couldn't calculate the price"
  },
  pay: {
    title: 'Payment', expiresIn: 'Your hold expires in', expired: 'The payment window has expired', choose: 'Choose a payment method',
    converted: 'Charged as {v}', payNow: 'Pay {v}', redirecting: 'Taking you to the secure payment page…', none: 'No payment methods are available right now'
  },
  result: {
    success: 'Payment successful', pending: 'Payment is processing', failed: 'Payment failed', cancelled: 'Payment cancelled',
    view: 'View booking', retry: 'Try again'
  },
  bookings: {
    addReviewPhotos: 'Add photos (up to {n})', photosChosen: '{n} photos selected', uploadPhotos: 'Upload photos',
    title: 'My bookings', active: 'Active', all: 'All', none: 'No bookings yet', noneHint: 'Find your first ride.',
    number: 'Booking no.', pickup: 'Pick-up', return: 'Return', created: 'Your booking is in', createdPending: "Waiting for the company to confirm — we'll notify you.",
    payNow: 'Complete payment', cancel: 'Cancel booking', cancelTitle: 'Cancel this booking?', cancelFree: 'Free cancellation until {d}.',
    vehicleChanged: 'The company changed your vehicle', vehicleChangedHint: 'Your price stays the same. If the new vehicle does not suit you, you can cancel for a full refund until pickup.',
    cancelRefund: '{n}% of the amount paid will be refunded.', cancelNoRefund: 'No refund applies.', cancelReason: 'Reason (optional)',
    cancelConfirm: 'Yes, cancel it', keep: 'Keep booking', invoice: 'Download invoice', directions: 'Directions', plate: 'Plate number',
    driver: 'Driver', price: 'Price details', paid: 'Paid', charges: 'Additional charges', cancellationFee: 'Cancellation fee',
    extraKm: 'Extra kilometres ({n} km)', reviewTitle: 'Rate your trip', overall: 'Overall', vehicleRating: 'Vehicle',
    serviceRating: 'Service', comment: 'Your comment (optional)', sendReview: 'Submit review', yourReview: 'Your review', timeline: 'Booking history',
    reviewThanks: 'Thanks for your review', cancelled: 'Booking cancelled'
  },
  status: ['Awaiting payment', 'Awaiting confirmation', 'Confirmed', 'Picked up', 'Completed', 'Cancelled', 'Rejected', 'Expired', 'No-show'],
  stage: { ready: 'Ready for pickup', disputed: 'Disputed' },
  paymentStatus: ['Unpaid', 'Paid', 'Partially refunded', 'Refunded'],
  meta: {
    homeTitle: 'Rivaro Rent — Car & vehicle rental in the UAE',
    homeDescription: 'Book cars, bikes and boats from trusted rental companies in Dubai, Abu Dhabi and Sharjah — one clear price, pick-up at the branch or the airport.',
    searchTitle: 'Vehicle rental in the UAE',
    searchIn: '{type} rental in {city}',
    vehicleTitle: 'Rent {title} in {city}',
    vehicleDescription: '{title} from {company} in {city} — {price} per day. Fast confirmation and a clear cancellation policy.'
  },
  account: {
    privacyTitle: 'Privacy & your data', marketingLabel: 'Offers and news by email', marketingHint: 'Optional - booking alerts and invoices always reach you.',
    exportTitle: 'A copy of your data', exportText: 'A JSON file with your account, bookings, payments, reviews, tickets and consents.',
    exportButton: 'Download my data', exportReady: 'Your file is ready and downloaded',
    title: 'My account', profileTab: 'Profile', documentsTab: 'Driver documents', securityTab: 'Security',
    completed: '{n} completed bookings', save: 'Save changes', saved: 'Saved', dob: 'Date of birth', nationality: 'Nationality',
    chooseNationality: 'Choose nationality', language: 'Language for messages and notifications',
    emailUnconfirmed: 'Your email is not confirmed', emailUnconfirmedText: 'Confirm it to receive booking confirmations and invoices.', sendCode: 'Send code',
    codeSent: 'We sent a 6-digit code to your email', code: 'Code', confirm: 'Confirm', emailConfirmed: 'Email confirmed',
    verifyTitle: 'Driver verification', verifyText: 'Upload your licence and ID once for a faster pick-up.', verified: 'Verified driver',
    license: 'Driving licence', identity: 'Emirates ID or passport',
    step: { missing: 'Not uploaded', pending: 'Under review', approved: 'Verified', rejected: 'Rejected — please upload again' },
    upload: 'Upload a document', docType: 'Document type', docNumber: 'Document number (optional)', issuingCountry: 'Issuing country',
    issueDate: 'Issue date', expiryDate: 'Expiry date', front: 'Front side', back: 'Back side',
    backOptional: 'Back side (optional)', chooseFile: 'Choose an image or PDF', fileHint: 'JPG, PNG, WEBP or PDF — up to 10MB',
    uploadSubmit: 'Upload for review', uploaded: 'Uploaded — we will review it shortly', expiresOn: 'Expires {d}', expired: 'Expired',
    reviewNote: 'Reviewer note', remove: 'Delete', noDocs: "You haven't uploaded any documents yet",
    problem: { type: 'Unsupported file type', size: 'File is larger than 10MB', expiry: 'Expiry date is required', expired: 'This document has expired', back: 'The back side is required for this document', issue: 'Issue date must be in the past' },
    docTypes: ['', 'Driving licence', 'Emirates ID', 'Passport', 'International licence'],
    passwordTitle: 'Change password', currentPassword: 'Current password', newPassword: 'New password',
    changePassword: 'Change', passwordChanged: 'Changed — your other devices were signed out', strength: ['Weak', 'Fair', 'Good', 'Strong'],
    deleteTitle: 'Delete account', deleteText: 'Your account and personal data are permanently deleted. Past invoices are kept without your details for tax purposes.',
    deleteConfirmLabel: 'Type your password to confirm', deleteButton: 'Permanently delete my account', deleted: 'Your account was deleted. Sorry to see you go.'
  },
  blog: {
    title: 'Journal', kicker: 'Getting around the UAE', text: 'Rental tips, drives worth taking, and everything to know before you pick up the keys.',
    search: 'Search articles…', categories: 'Categories', all: 'All', count: '{n} articles', readMinutes: '{n} min read', read: 'Read the article',
    empty: 'No articles yet — coming soon', noMatches: 'No matching articles', related: 'Read next', share: 'Share', copied: 'Link copied',
    ctaTitle: 'Ready to drive?', ctaText: 'Compare hundreds of vehicles from verified companies and book in a minute.', ctaButton: 'Browse vehicles'
  },
  phone: {
    title: 'Your phone number is not verified', text: 'Verify it to get important booking alerts by SMS.', send: 'Send code', confirm: 'Verify',
    sent: 'We texted you a 6-digit code', confirmed: 'Phone number verified', badge: 'Verified'
  },
  phoneAuth: {
    byPhone: 'Phone', loginText: 'Sign in or create an account with your phone — we text you a code.', number: 'Phone number',
    hint: 'UAE numbers: 05x or international format +971.', send: 'Send code', sentTo: 'We sent a 6-digit code to {phone} — valid for 10 minutes.',
    change: 'Change number', newAccount: 'New number — enter your name to finish your account.', registerByPhone: 'Sign up with phone',
    lockedHint: 'Your number is how you sign in — add an email to change it.', addEmailTitle: 'Add your email',
    addEmailText: 'To receive invoices and booking confirmations by email too.', addEmailButton: 'Add', sendDeleteCode: 'Text me a confirmation code'
  },
  otp: {
    modes: 'Sign-in method', byPassword: 'Password', byCode: 'Email code',
    loginText: 'We email you a 6-digit code — no password needed.', sendLogin: 'Send sign-in code',
    sentIfExists: 'If {email} is registered, a code will arrive within a minute.', sentTo: 'We sent a 6-digit code to {email} — valid for 10 minutes.',
    resendIn: 'Resend in {s}s', changeEmail: 'Change email',
    verifyTitle: 'Verify your email', verifyText: 'One last step: the code proves the email is yours, and it’s required before your first booking so confirmations and invoices reach you.',
    later: 'Later'
  },
  forgot: {
    title: 'Reset your password', text: "Enter your email and we'll send a 6-digit code.", send: 'Send code',
    sentText: "If the email is registered you'll receive it within a minute. Enter the code and a new password.", reset: 'Set new password',
    done: 'Password changed — sign in now', resend: 'Resend', back: 'Back to sign in'
  },
  notif: {
    title: 'Notifications', markAll: 'Mark all as read', none: 'No notifications', viewAll: 'All notifications',
    now: 'now', minute: '{n}m ago', hour: '{n}h ago', day: '{n}d ago'
  },
  rep: { link: 'Report', send: 'Send report', sent: 'Thanks — the platform team will review it', details: 'Details (optional, required for “Other”)', chooseReason: 'Choose a reason', explain: 'Please explain the reason', reasons: ['Offensive', 'Personal information', 'Spam or unrelated', 'Not about a rental', 'Other'] },
  addr: {
    tab: 'Addresses', text: 'Saved addresses appear as quick picks when you ask for the vehicle to be delivered or collected.', add: 'Add address', edit: 'Edit',
    remove: 'Delete', confirmDelete: 'Delete this address?', none: 'No saved addresses yet', default: 'Default', label: 'Address name',
    presets: ['Home', 'Work', 'Hotel'], notes: 'Extra details', notesHint: 'Building, flat, landmark', makeDefault: 'Make this my default address',
    cancel: 'Cancel', required: 'Fill in the name and the address', saved: 'Your saved addresses'
  },
  sess: {
    title: 'Devices & sessions', text: 'Devices currently signed in to your account. If you don’t recognise one, end it and change your password.',
    thisDevice: 'This device', unknown: 'Unknown device', lastActive: 'Last active {d}', revoke: 'End',
    revokeOthers: 'Sign out of other devices ({n})', confirmOthers: 'Sign out of all other devices?', revoked: 'Session ended — that device signs out within minutes'
  },
  cur: { label: 'Display currency', auto: 'Currency', original: 'Each vehicle’s currency', note: 'Approximate conversion at today’s rate, for browsing only — you book and pay in the company’s currency.', payIn: 'Paid in {c}' },
  loc: {
    title: 'Pickup locations', text: 'Every rental branch across the UAE: airports, opening hours, delivery to your address, and who is open now.',
    airport: 'Airport branches', delivery: 'Delivery to address', deliveryKm: 'Delivery up to {n} km', oneWay: 'Return to another branch',
    count: '{n} locations', openNow: 'Open now', closedNow: 'Closed now', closedToday: 'Holiday today', closure: 'Closed {d}: {r}',
    browse: 'Company fleet', call: 'Call', none: 'No matching locations'
  },
  companies: {
    title: 'Rental companies', text: 'Verified companies across the UAE — compare ratings, fleets and branches.', search: 'Search by company name',
    sortRating: 'Top rated', sortVehicles: 'Largest fleet', sortName: 'Name', vehicles: '{n} vehicles', branches: '{n} branches',
    none: 'No matching companies', since: 'On Rivaro Rent since {y}', contact: 'Contact', call: 'Call', whatsapp: 'WhatsApp',
    fleet: 'Fleet', branchesTitle: 'Branches', policies: 'Company policies', reviews: 'Customer reviews', allVehicles: 'All vehicles',
    platform: 'Rivaro Rent fleet', metaTitle: '{name} — Vehicle rental in the UAE', metaDescription: '{name}: {vehicles} vehicles across {branches} branches, rated {rating} by {reviews} customers. Book online on Rivaro Rent.'
  },
  fav: {
    title: 'Favorites', add: 'Add to favorites', remove: 'Remove from favorites', save: 'Save', saved: 'Saved', count: '{n} saved vehicles',
    empty: 'No favorites yet', emptyHint: 'Tap the heart on any vehicle to find it here later.', browse: 'Browse vehicles',
    priceAlert: 'Alert me when the price drops', alertHint: "Turn on the alert for any vehicle and we'll notify you if its price drops."
  },
  dlv: {
    title: 'Delivery & collection', delivery: 'Deliver the vehicle to me', collection: 'Collect the vehicle from me',
    deliveryHint: 'The vehicle comes to you at pickup time instead of you going to the branch.', collectionHint: 'An agent collects it from you at return time.',
    pricingFixed: '{fee} each way', pricingPerKm: '{base} + {km} per km from the branch', radius: 'up to {n} km',
    address: 'Address', addressHint: 'Building, street, area, anything that helps the agent', mapLink: 'Map link or coordinates',
    useMyLocation: 'My location', badLink: 'No coordinates found in the link — open the place in Google Maps and copy the full link, or use your location.',
    geoFailed: 'Could not get your location — allow location access or paste a link.', estimate: '~{km} km · {fee}',
    outOfRange: '{km} km — outside the delivery area ({n} km)', check: 'Check on map', needPin: 'Pin the location to price the delivery and guide the agent.',
    sameAddress: 'Same as delivery address', incomplete: 'Complete the delivery address and map location, or turn the option off.',
    statuses: ['Scheduled', 'On the way', 'Done']
  },
  ins: {
    title: 'Insurance', hint: 'One plan per booking. The deductible is the most you pay per incident.', included: 'Included',
    deductible: 'Deductible per incident', limit: 'Coverage limit', vehicleValue: 'Up to vehicle value', terms: 'Coverage & exclusions',
    covers: 'Covers', excludes: 'Does not cover', none: 'No extra insurance', noneHint: 'You are liable for damage in full per the company terms.', agreed: 'Terms you agreed to'
  },
  sup: {
    title: 'Support', subtitle: 'Your tickets with the Rivaro Rent team and rental companies — we usually reply within working hours.', newTicket: 'New ticket',
    empty: 'No tickets yet', emptyHint: 'Having trouble with a booking, payment or vehicle? Open a ticket and we will follow up.', faq: 'FAQ',
    platform: 'Rivaro Rent Support', category: 'Issue type', booking: 'Related booking', noBooking: 'Not about a specific booking',
    toCompany: 'The ticket goes straight to the rental company; you can escalate it to the platform.', toPlatform: 'The ticket goes to the Rivaro Rent support team.',
    subject: 'Subject', message: 'Details', messageHint: 'Describe what happened, when, and what you expect from us.',
    attach: 'Attach photos or PDF', attachHint: 'Up to {n} files · 10MB', removeFile: 'Remove attachment', submit: 'Send ticket',
    accidentHint: 'In an emergency call the police on 999 first, then the branch — the ticket is for follow-up.',
    you: 'You', reply: 'Your reply', replyReopen: 'Your reply (reopens the ticket)', replyHint: 'Write your message…', send: 'Send',
    resolvedHint: 'The team marked this ticket resolved. If the issue persists reply here to reopen it; otherwise it closes automatically after 7 days.',
    closedHint: 'This ticket is closed. For a new issue open a new ticket.', escalated: 'Escalated',
    escalate: 'Escalate to Rivaro Rent', escalateHint: 'Not resolved with the company? Ask the platform team to step in.',
    escalateConfirm: 'Escalate this ticket to Rivaro Rent?', close: 'Issue solved — close the ticket', closeConfirm: 'Close the ticket? You will not be able to reply afterwards.',
    statuses: ['Awaiting reply', 'Team replied', 'Resolved', 'Closed'],
    categories: ['Booking', 'Payment & refund', 'Vehicle', 'Account & verification', 'Complaint', 'Accident or breakdown', 'Other'],
    problem: { category: 'Choose the issue type', subject: 'Subject must be at least 4 characters', message: 'Add details (at least 10 characters)', tooMany: 'Up to 3 attachments', tooBig: 'File is larger than 10MB', type: 'Attachments must be images (JPG, PNG, WEBP) or PDF' },
    help: 'Get help with this booking'
  },
  ext: {
    title: 'Extend booking', intro: 'Need the vehicle longer? Current return: {d}.', request: 'Request an extension', newReturn: 'New return time',
    afterCurrent: 'Choose a time after the current return', pricing: 'Calculating price…', difference: 'Due for the extension',
    newTotal: 'Booking total after extension {v} — duration {d}', approvalNote: 'The company will reply; the vehicle is held for you until then.',
    instantNote: 'Applied instantly.', onlineNote: 'The difference is paid online.', branchNote: 'The difference is paid at the branch.', note: 'Note to the company (optional)',
    submit: 'Confirm extension request', pending: 'Extension awaiting the company', awaitingPay: 'Pay the difference to lock in the new time',
    expiresIn: 'Expires in', payDiff: 'Pay extension', cancel: 'Cancel extension request', payTitle: 'Pay for the extension',
    statuses: ['Awaiting company', 'Awaiting payment', 'Applied', 'Rejected', 'Cancelled', 'Expired']
  },
  content: {
    updated: 'Last updated:', questions: 'A question about this page?', contactUs: 'Contact us',
    about: 'About', terms: 'Terms of use', privacy: 'Privacy policy', rentalTerms: 'Rental terms', help: 'Help',
    helpTitle: 'Help centre', helpText: 'Quick answers about booking, payment, documents and pick-up.', searchFaq: 'Search questions…',
    noMatches: 'No matching questions', stillNeedHelp: "Didn't find your answer?", stillNeedHelpText: 'Our team replies by email within one business day.',
    contactTitle: 'Contact us', contactText: 'A question about a booking, a payment, or a partnership? Write to us and we will reply by email.',
    replyTime: 'We reply within one business day', name: 'Name', phone: 'Phone (optional)', topic: 'Topic',
    bookingNumber: 'Booking number (if any)', message: 'Your message', send: 'Send', another: 'Send another',
    sentTitle: 'Message received', sentText: 'Thanks for reaching out. We will reply to your email soon.',
    topicGeneral: 'General question', topicBooking: 'Booking', topicPayment: 'Payment & refunds', topicPartnership: 'Partnership (rental companies)', topicComplaint: 'Complaint',
    problems: { name: 'Enter your name', email: 'Invalid email', message: 'Message is too short (at least 10 characters)' }
  },
  damage: {
    title: 'Damage reports', proposed: 'Branch estimate', approved: 'Approved charge', final: 'Platform decision', pendingNote: 'The company reviews it before any charge.',
    deadline: 'You can object until {d}', accept: 'I accept the charge', object: 'Object', objectTitle: 'Reason for objection', objectHint: 'e.g. the scratch was already there at pick-up (pick-up photo 2)',
    send: 'Send objection', objected: 'Your objection', accepted: 'You accepted the charge', seePhotos: 'Inspection photos are in the booking record above.', tooShort: 'Write a clear reason (at least 10 characters)',
    status: { 1: 'Awaiting company review', 2: 'Approved', 3: 'Rejected', 4: 'Your objection is with the platform', 5: 'Final decision' } as Record<number, string>
  },
  deposit: {
    title: 'Security deposit', amount: 'Amount', method: 'Method', heldAt: 'Taken', captured: 'Deducted', released: 'Returned to you', reason: 'Deduction reason', settledAt: 'Settled',
    pendingNote: 'Returned after the vehicle is returned and inspected. Any deduction will show its reason here.',
    status: { 1: 'Held', 2: 'Fully returned', 3: 'Partly deducted, rest returned', 4: 'Fully deducted', 5: 'Waived' } as Record<number, string>,
    methods: { 1: 'Cash', 2: 'Card hold', 3: 'Bank transfer', 4: 'Waived' } as Record<number, string>
  },
  footer: { rights: 'All rights reserved', forCompanies: 'For companies: become a partner', platform: 'Platform', support: 'Support', legal: 'Legal', companies: 'For companies' },
  notFound: { title: 'Page not found', home: 'Back to home' },
  soon: { title: 'Coming soon', text: 'This page arrives in the next batch.' },
  days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
};
