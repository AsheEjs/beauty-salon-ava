// ─── Salon Ava — Default Data + Storage API ────────────────────

const DEFAULT_STAFF = [
  {
    id: 0, name: 'مدیریت سالن آوا', role: 'مدیر کل', isManager: true,
    username: 'manager', password: 'manager123',
    photo: 'https://loremflickr.com/300/300/woman,manager,professional?lock=600',
    specialties: [], bio: 'مدیریت کل سالن زیبایی آوا', isActive: true,
  },
  {
    id: 1, name: 'دکتر مریم صادقی', role: 'متخصص پوست و زیبایی', isManager: false,
    username: 'maryam', password: 'staff123',
    photo: 'https://loremflickr.com/300/300/woman,doctor,beauty?lock=601',
    specialties: ['لیزر موهای زائد', 'تزریق ژل', 'پاکسازی پوست'],
    bio: 'دکتر صادقی با بیش از ۱۰ سال تجربه در زمینه پوست و زیبایی، از برترین متخصصان آوا است. دارای بورد تخصصی پوست از دانشگاه تهران.', isActive: true,
  },
  {
    id: 2, name: 'سارا رضایی', role: 'آرایشگر ارشد مو', isManager: false,
    username: 'sara', password: 'staff123',
    photo: 'https://loremflickr.com/300/300/woman,hairdresser,salon?lock=602',
    specialties: ['رنگ مو', 'کراتین برزیلی', 'هایلایت و بالیاژ'],
    bio: 'سارا با ۸ سال تجربه در آرایشگاه‌های معتبر تهران، متخصص تکنیک‌های رنگ‌آمیزی مدرن و مراقبت از مو است.', isActive: true,
  },
  {
    id: 3, name: 'نیلوفر احمدی', role: 'متخصص ناخن و ناخن‌آرایی', isManager: false,
    username: 'niloufar', password: 'staff123',
    photo: 'https://loremflickr.com/300/300/woman,nail,beauty?lock=603',
    specialties: ['ژل ناخن', 'طراحی ناخن', 'مانیکور و پدیکور'],
    bio: 'نیلوفر متخصص هنر ناخن با ۶ سال تجربه در طراحی‌های خلاقانه و مدرن. برنده جشنواره هنر ناخن ۱۴۰۲.', isActive: true,
  },
];

const DEFAULT_SERVICES = [
  { id:1,  name:'پاکسازی پوست حرفه‌ای',  category:'پوست',  price:350000,  duration:60,  staffIds:[1], image:'https://loremflickr.com/400/280/facial,skincare,spa?lock=701', desc:'پاکسازی عمیق با دستگاه‌های پیشرفته اروپایی' },
  { id:2,  name:'لیزر موهای زائد',        category:'پوست',  price:800000,  duration:30,  staffIds:[1], image:'https://loremflickr.com/400/280/laser,skin,beauty?lock=702', desc:'لیزر دایود با کمترین درد و بیشترین اثربخشی' },
  { id:3,  name:'تزریق ژل و بوتاکس',     category:'پوست',  price:2500000, duration:45,  staffIds:[1], image:'https://loremflickr.com/400/280/cosmetic,injection,beauty?lock=703', desc:'فیلر با برندهای معتبر اروپایی، طبیعی و ماندگار' },
  { id:4,  name:'رنگ مو حرفه‌ای',         category:'مو',    price:450000,  duration:120, staffIds:[2], image:'https://loremflickr.com/400/280/hair,color,salon?lock=704', desc:'رنگ با محصولات بدون آمونیاک، بدون آسیب' },
  { id:5,  name:'کراتین برزیلی',          category:'مو',    price:1200000, duration:180, staffIds:[2], image:'https://loremflickr.com/400/280/keratin,hair,treatment?lock=705', desc:'کراتین اصل برزیلی، ماندگاری ۶ ماهه' },
  { id:6,  name:'هایلایت و بالیاژ',       category:'مو',    price:700000,  duration:150, staffIds:[2], image:'https://loremflickr.com/400/280/highlight,hair,balayage?lock=706', desc:'تکنیک‌های مدرن رنگ‌آمیزی بدون فویل' },
  { id:7,  name:'ژل ناخن فرانسوی',        category:'ناخن', price:280000,  duration:90,  staffIds:[3], image:'https://loremflickr.com/400/280/nail,gel,french?lock=707', desc:'ژل با کیفیت برتر، ماندگاری ۳ هفته' },
  { id:8,  name:'طراحی ناخن هنری',        category:'ناخن', price:180000,  duration:60,  staffIds:[3], image:'https://loremflickr.com/400/280/nail,art,design?lock=708', desc:'طراحی‌های ویژه و خلاقانه روی ناخن' },
  { id:9,  name:'مانیکور و پدیکور',       category:'ناخن', price:200000,  duration:75,  staffIds:[3], image:'https://loremflickr.com/400/280/manicure,pedicure,spa?lock=709', desc:'مانیکور کامل با ماساژ آرامش‌بخش' },
  { id:10, name:'میکاپ عروس',             category:'آرایش',price:2000000, duration:150, staffIds:[1,2], image:'https://loremflickr.com/400/280/bride,wedding,makeup?lock=710', desc:'آرایش حرفه‌ای عروس با محصولات لوکس' },
  { id:11, name:'طراحی ابرو',             category:'آرایش',price:120000,  duration:30,  staffIds:[1,2,3], image:'https://loremflickr.com/400/280/eyebrow,beauty,spa?lock=711', desc:'شکل‌دهی و طراحی ابرو با جدیدترین تکنیک‌ها' },
  { id:12, name:'مراقبت ویژه مو',         category:'مو',    price:350000,  duration:60,  staffIds:[2], image:'https://loremflickr.com/400/280/hair,treatment,spa?lock=712', desc:'ماسک تخصصی و مراقبت عمیق برای موهای آسیب‌دیده' },
];

const DEFAULT_BLOG = [
  { id:1, title:'راهنمای مراقبت از مو در فصل تابستان', excerpt:'آفتاب، کلر استخر و گرما می‌توانند به مو آسیب برسانند. این نکات را بدانید.', content:'در فصل تابستان، موها به مراقبت بیشتری نیاز دارند. استفاده از کندیشنر مناسب، روغن آرگان و محافظت از آفتاب از مهمترین نکاتی هستند که باید به آنها توجه کنید. همچنین بعد از شنا در استخر، حتماً موها را با شامپو مخصوص شستشو دهید تا کلر باقیمانده پاک شود.', image:'https://loremflickr.com/800/480/hair,summer,care?lock=801', author:'سارا رضایی', authorId:2, date:'۱۴۰۳/۴/۱۵', category:'مو', readTime:'۵ دقیقه' },
  { id:2, title:'همه چیز درباره لیزر موهای زائد', excerpt:'آیا لیزر دردناک است؟ چند جلسه نیاز است؟ پاسخ همه سوالات شما.', content:'لیزر موهای زائد با استفاده از نور متمرکز، فولیکول‌های مو را هدف قرار می‌دهد. دستگاه‌های مدرن دایود با کولینگ داخلی، این فرآیند را تقریباً بدون درد می‌کنند. معمولاً بین ۶ تا ۸ جلسه برای نتیجه دائمی نیاز است.', image:'https://loremflickr.com/800/480/laser,beauty,skin?lock=802', author:'دکتر مریم صادقی', authorId:1, date:'۱۴۰۳/۳/۲۸', category:'پوست', readTime:'۷ دقیقه' },
  { id:3, title:'ترندهای ناخن در سال ۲۰۲۴', excerpt:'از کرومیوم تا طرح‌های مارمر — بهترین ترندهای ناخن را بشناسید.', content:'دنیای مد ناخن در سال ۲۰۲۴ پر از تنوع است. طرح‌های کرومیوم با درخشش فلزی، طراحی‌های مارمر با خطوط ظریف، و ناخن‌های بافت‌دار از جمله پرطرفدارترین ترندهای این فصل هستند.', image:'https://loremflickr.com/800/480/nail,art,trendy?lock=803', author:'نیلوفر احمدی', authorId:3, date:'۱۴۰۳/۳/۱۰', category:'ناخن', readTime:'۴ دقیقه' },
  { id:4, title:'چگونه پوست را از آلودگی محافظت کنیم؟', excerpt:'آلودگی هوا یکی از دشمنان اصلی پوست است. روش‌های مقابله را بیاموزید.', content:'آلودگی هوا باعث پیری زودرس، کدری و منافذ بسته پوست می‌شود. استفاده از ضدآفتاب، پاکسازی دوگانه در شب، و آنتی‌اکسیدان‌هایی مثل ویتامین C در روتین صبح از مهمترین راهکارها هستند.', image:'https://loremflickr.com/800/480/skincare,face,beauty?lock=804', author:'دکتر مریم صادقی', authorId:1, date:'۱۴۰۳/۲/۲۰', category:'پوست', readTime:'۶ دقیقه' },
  { id:5, title:'تفاوت رنگ مو آمونیاکی و بدون آمونیاک', excerpt:'کدام رنگ بهتر است؟ آیا رنگ‌های بدون آمونیاک واقعاً بی‌ضررند؟', content:'رنگ‌های بدون آمونیاک از مواد جایگزین مثل مونواتانولامین استفاده می‌کنند. اگرچه کمتر آسیب می‌رسانند، اما در مقابل رنگ‌های آمونیاکی پوشش کمتری دارند. انتخاب بهترین گزینه بستگی به نوع مو و هدف شما دارد.', image:'https://loremflickr.com/800/480/hair,color,dye?lock=805', author:'سارا رضایی', authorId:2, date:'۱۴۰۳/۲/۵', category:'مو', readTime:'۵ دقیقه' },
  { id:6, title:'میکاپ ماندگار در روزهای گرم', excerpt:'در تابستان هم آرایش خود را تازه نگه دارید با این ترفندهای حرفه‌ای.', content:'برای آرایش ماندگار در گرمای تابستان: از پرایمر ضدچربی شروع کنید، از کرم پودر با فرمول SPF استفاده کنید و با اسپری فیکساتور تمام کنید. بلاشر و هایلایتر کرمی را با پودری جایگزین کنید.', image:'https://loremflickr.com/800/480/makeup,summer,beauty?lock=806', author:'سارا رضایی', authorId:2, date:'۱۴۰۳/۱/۲۵', category:'آرایش', readTime:'۴ دقیقه' },
];

const SALON_INFO = {
  name:    'سالن زیبایی آوا',
  address: 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۴۵',
  phone:   '۰۲۱-۸۸۴۴۳۳۲۲',
  mobile:  '۰۹۱۲-۱۲۳ ۴۵ ۶۷',
  email:   'info@ava-salon.ir',
  hours:   'شنبه تا پنجشنبه: ۹ صبح تا ۹ شب | جمعه: ۱۰ صبح تا ۷ شب',
};

// ─── Storage API ──────────────────────────────────────────────────
const Salon = {
  _get(k, d)  { try { const s = localStorage.getItem('ava_'+k); return s ? JSON.parse(s) : d; } catch { return d; } },
  _save(k, v) { try { localStorage.setItem('ava_'+k, JSON.stringify(v)); } catch {} },

  staff: {
    get()      { return Salon._get('staff', DEFAULT_STAFF); },
    save(d)    { Salon._save('staff', d); },
    add(s)     { const l = Salon.staff.get(); s.id = Date.now(); l.push(s); Salon.staff.save(l); },
    update(s)  { Salon.staff.save(Salon.staff.get().map(x => x.id === s.id ? s : x)); },
    delete(id) { Salon.staff.save(Salon.staff.get().filter(x => x.id !== id && x.id !== 0)); },
    byId(id)   { return Salon.staff.get().find(x => x.id === id); },
    active()   { return Salon.staff.get().filter(s => s.isActive && !s.isManager); },
  },

  services: {
    get()      { return Salon._get('services', DEFAULT_SERVICES); },
    save(d)    { Salon._save('services', d); },
    add(s)     { const l = Salon.services.get(); s.id = Date.now(); l.push(s); Salon.services.save(l); },
    update(s)  { Salon.services.save(Salon.services.get().map(x => x.id === s.id ? s : x)); },
    delete(id) { Salon.services.save(Salon.services.get().filter(x => x.id !== id)); },
  },

  reservations: {
    get()      { return Salon._get('reservations', []); },
    save(d)    { Salon._save('reservations', d); },
    add(r)     {
      r.id        = 'RES-' + Math.floor(100000 + Math.random() * 900000);
      r.createdAt = new Date().toISOString();
      r.status    = 'pending';
      r.isNew     = true;
      const l     = Salon.reservations.get();
      l.unshift(r);
      Salon.reservations.save(l);
      return r.id;
    },
    updateStatus(id, status) {
      Salon.reservations.save(Salon.reservations.get().map(r => r.id === id ? Object.assign({}, r, { status, isNew: false }) : r));
    },
    newCount()   { return Salon.reservations.get().filter(r => r.isNew).length; },
    markAllRead(){ Salon.reservations.save(Salon.reservations.get().map(r => Object.assign({}, r, { isNew: false }))); },
  },

  blog: {
    get()      { return Salon._get('blog', DEFAULT_BLOG); },
    save(d)    { Salon._save('blog', d); },
    add(p)     { const l = Salon.blog.get(); p.id = Date.now(); l.unshift(p); Salon.blog.save(l); },
    update(p)  { Salon.blog.save(Salon.blog.get().map(x => x.id === p.id ? p : x)); },
    delete(id) { Salon.blog.save(Salon.blog.get().filter(x => x.id !== id)); },
  },

  consultations: {
    get()      { return Salon._get('consultations', []); },
    save(d)    { Salon._save('consultations', d); },
    start(c)   {
      c.id        = 'CONS-' + Math.floor(100000 + Math.random() * 900000);
      c.createdAt = new Date().toISOString();
      c.status    = 'open';
      c.isNew     = true;
      c.messages  = [{ from:'customer', text: c.firstMessage, time: new Date().toISOString() }];
      delete c.firstMessage;
      const l     = Salon.consultations.get();
      l.unshift(c);
      Salon.consultations.save(l);
      return c.id;
    },
    reply(id, staffId, text, from) {
      const l = Salon.consultations.get();
      const c = l.find(x => x.id === id);
      if (!c) return;
      const isStaff = !from || from === 'staff';
      c.messages.push({ from: isStaff ? 'staff' : 'customer', staffId: isStaff ? staffId : undefined, text, time: new Date().toISOString() });
      if (isStaff) c.status = 'answered';
      Salon.consultations.save(l);
    },
    newCount(staffId) {
      const all = Salon.consultations.get().filter(c => c.isNew);
      if (staffId === 0 || staffId === undefined) return all.length;
      return all.filter(c => c.staffId === staffId).length;
    },
    markRead(id) {
      const l = Salon.consultations.get();
      const c = l.find(x => x.id === id);
      if (c) { c.isNew = false; Salon.consultations.save(l); }
    },
    forStaff(staffId) {
      const all = Salon.consultations.get();
      if (staffId === 0) return all;
      return all.filter(c => c.staffId === staffId);
    },
    byPhone(phone) { return Salon.consultations.get().filter(c => c.customerPhone === phone); },
  },

  auth: {
    login(username, password) {
      const found = Salon.staff.get().find(s => s.username === username && s.password === password);
      if (!found) return null;
      sessionStorage.setItem('ava_session', JSON.stringify(found));
      return found;
    },
    logout()     { sessionStorage.removeItem('ava_session'); },
    current()    { try { return JSON.parse(sessionStorage.getItem('ava_session')); } catch { return null; } },
    isLoggedIn() { return !!Salon.auth.current(); },
  },
};
