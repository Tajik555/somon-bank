import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownLeft, ArrowUpRight, BarChart3, Bell, ChevronDown, ChevronRight,
  CircleDollarSign, CreditCard, Ellipsis, Eye, EyeOff, Globe2, HelpCircle,
  Home, Landmark, Moon, Plus, Search, Send, Settings, ShieldCheck, Sun,
  WalletCards, X, ArrowLeftRight, ReceiptText, PiggyBank, UserRound,
  TrendingUp, Smartphone, Wifi, LockKeyhole, Check, SlidersHorizontal
} from 'lucide-react';
import './styles.css';

const transactions = [
  { name: 'Бахром Саидов', detail: 'Внутренний перевод', amount: '-245 TJS', time: 'Сегодня, 10:42', icon: 'BS', type: 'send' },
  { name: 'Alif Mobi', detail: 'Пополнение телефона', amount: '-35 TJS', time: 'Сегодня, 09:18', icon: 'AM', type: 'phone' },
  { name: 'Зарплата', detail: 'ООО «Памир Тех»', amount: '+8 500 TJS', time: '19 дек, 08:30', icon: 'ZT', type: 'income' },
  { name: 'Market 24', detail: 'Продукты', amount: '-126.40 TJS', time: '18 дек, 18:05', icon: 'M24', type: 'shop' }
];

const nav = [
  { id: 'overview', label: 'Обзор', icon: Home },
  { id: 'accounts', label: 'Счета', icon: WalletCards },
  { id: 'transfers', label: 'Переводы', icon: ArrowLeftRight },
  { id: 'payments', label: 'Платежи', icon: ReceiptText },
  { id: 'cards', label: 'Карты', icon: CreditCard },
  { id: 'analytics', label: 'Аналитика', icon: BarChart3 },
  { id: 'savings', label: 'Накопления', icon: PiggyBank }
];

function Logo() {
  return <div className="brand"><div className="brand-mark"><span>S</span></div><span>Somon</span></div>;
}

function IconButton({ children, label, onClick, className = '' }) {
  return <button className={`icon-button ${className}`} aria-label={label} title={label} onClick={onClick}>{children}</button>;
}

function App() {
  const [page, setPage] = useState('overview');
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [dark, setDark] = useState(false);
  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState('');
  const [range, setRange] = useState('Неделя');
  const [demo, setDemo] = useState(true);

  const flash = (text) => {
    setNotice(text);
    window.setTimeout(() => setNotice(''), 2800);
  };

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <aside className="sidebar">
        <Logo />
        <nav className="nav">
          <span className="nav-label">БАНКИНГ</span>
          {nav.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.id} className={page === item.id ? 'nav-item active' : 'nav-item'} onClick={() => setPage(item.id)}>
                <Icon size={18} strokeWidth={1.8} /><span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item" onClick={() => setPage('support')}><HelpCircle size={18} /><span>Поддержка</span></button>
          <button className="nav-item" onClick={() => setPage('settings')}><Settings size={18} /><span>Настройки</span></button>
          <div className="profile">
            <div className="avatar">АБ</div>
            <div><strong>Алишер Б.</strong><span>Личный аккаунт</span></div>
            <ChevronRight size={16} />
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="mobile-brand"><Logo /></div>
          <div className="search"><Search size={17} /><span>Поиск в приложении</span><kbd>⌘ K</kbd></div>
          <div className="top-actions">
            {demo && <button className="demo-pill" onClick={() => setModal('demo')}><span /> Demo Mode</button>}
            <button className="language" onClick={() => flash('Язык интерфейса: Русский')}>RU <ChevronDown size={14} /></button>
            <IconButton label={dark ? 'Светлая тема' : 'Тёмная тема'} onClick={() => setDark(v => !v)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</IconButton>
            <IconButton label="Уведомления" onClick={() => flash('Новых уведомлений нет')} className="notification"><Bell size={18}/><i /></IconButton>
          </div>
        </header>

        {page === 'overview' && <Overview balanceVisible={balanceVisible} setBalanceVisible={setBalanceVisible} setModal={setModal} setPage={setPage} range={range} setRange={setRange} />}
        {page === 'accounts' && <Accounts setModal={setModal} />}
        {page === 'transfers' && <Transfers setModal={setModal} />}
        {page === 'payments' && <Payments flash={flash} />}
        {page === 'cards' && <Cards flash={flash} />}
        {page === 'analytics' && <Analytics range={range} setRange={setRange} />}
        {page === 'savings' && <Savings setModal={setModal} />}
        {page === 'support' && <Support flash={flash} />}
        {page === 'settings' && <SettingsPage dark={dark} setDark={setDark} />}
      </main>

      {modal && <Modal type={modal} onClose={() => setModal(null)} flash={flash} />}
      {notice && <div className="toast"><Check size={16}/>{notice}</div>}

      <nav className="mobile-nav">
        {nav.slice(0, 5).map(item => {
          const Icon = item.icon;
          return <button key={item.id} className={page === item.id ? 'active' : ''} onClick={() => setPage(item.id)}><Icon size={19}/><span>{item.label}</span></button>
        })}
      </nav>
    </div>
  );
}

function Overview({ balanceVisible, setBalanceVisible, setModal, setPage, range, setRange }) {
  return (
    <div className="content">
      <section className="welcome">
        <div><p>Суббота, 20 декабря</p><h1>Добрый день, Алишер</h1></div>
        <div className="balance-controls"><button onClick={() => setBalanceVisible(v => !v)}>{balanceVisible ? <Eye size={16}/> : <EyeOff size={16}/>} {balanceVisible ? 'Скрыть баланс' : 'Показать баланс'}</button></div>
      </section>

      <section className="hero-grid">
        <article className="balance-card">
          <div className="card-top"><span>Общий баланс</span><IconButton label="Настройки баланса" onClick={() => setPage('accounts')}><Ellipsis size={19}/></IconButton></div>
          <div className="balance-value">{balanceVisible ? '48 250,00' : '••••••'} <span>TJS</span></div>
          <div className="balance-sub"><span><TrendingUp size={14}/> +12,4%</span> за этот месяц</div>
          <div className="quick-actions">
            <button onClick={() => setModal('transfer')}><span><ArrowUpRight size={20}/></span><b>Отправить</b></button>
            <button onClick={() => setModal('topup')}><span><ArrowDownLeft size={20}/></span><b>Пополнить</b></button>
            <button onClick={() => setModal('exchange')}><span><ArrowLeftRight size={20}/></span><b>Обменять</b></button>
            <button onClick={() => setModal('pay')}><span><ReceiptText size={20}/></span><b>Оплатить</b></button>
          </div>
        </article>

        <article className="spending-card">
          <div className="card-heading"><div><span>Расходы за месяц</span><strong>4 820 TJS</strong></div><button onClick={() => setPage('analytics')}>Подробнее <ChevronRight size={14}/></button></div>
          <div className="donut-wrap"><div className="donut"><div><b>68%</b><span>лимита</span></div></div><div className="legend"><div><i className="green"/><span>Продукты</span><b>1 840</b></div><div><i className="blue"/><span>Переводы</span><b>1 260</b></div><div><i className="yellow"/><span>Развлечения</span><b>920</b></div></div></div>
        </article>
      </section>

      <section className="lower-grid">
        <article className="panel transactions-panel">
          <div className="panel-heading"><div><h2>Последние операции</h2><p>Движение средств по вашим счетам</p></div><button onClick={() => setModal('history')}>Все операции <ChevronRight size={14}/></button></div>
          <div className="transaction-list">
            {transactions.map((tx, i) => <button className="transaction" key={i} onClick={() => setModal('transaction')}><div className={`tx-icon ${tx.type}`}>{tx.type === 'income' ? <ArrowDownLeft size={18}/> : tx.type === 'phone' ? <Smartphone size={18}/> : tx.type === 'shop' ? <Landmark size={18}/> : <ArrowUpRight size={18}/>}</div><div className="tx-main"><strong>{tx.name}</strong><span>{tx.detail}</span></div><div className="tx-meta"><strong className={tx.amount.startsWith('+') ? 'positive' : ''}>{tx.amount}</strong><span>{tx.time}</span></div></button>)}
          </div>
        </article>

        <article className="panel market-panel">
          <div className="panel-heading"><div><h2>Курсы валют</h2><p>Обновлено 09:41</p></div><button onClick={() => setModal('exchange')}>Обменять</button></div>
          <div className="rates">
            <div><div className="currency usd">USD</div><strong>10,32</strong><span>+0.08</span></div>
            <div><div className="currency eur">EUR</div><strong>12,04</strong><span className="down">−0.03</span></div>
            <div><div className="currency rub">RUB</div><strong>0,112</strong><span>+0.01</span></div>
          </div>
        </article>
      </section>
    </div>
  );
}

function Accounts({ setModal }) {
  return <Page title="Счета" subtitle="Управление вашими балансами" action={<button className="primary" onClick={() => setModal('account')}><Plus size={16}/> Открыть счёт</button>}>
    <div className="account-grid">
      {[
        ['Основной счёт', '48 250,00 TJS', 'tjs', '•••• 2048'],
        ['Dollar account', '1 240,80 USD', 'usd', '•••• 7391'],
        ['Euro account', '860,25 EUR', 'eur', '•••• 1182']
      ].map(([name, balance, cls, number]) => <article className="account-card" key={name}><div className="account-icon"><Landmark size={19}/></div><div><span>{name}</span><strong>{balance}</strong></div><b>{number}</b><button onClick={() => setModal('details')}>Реквизиты <ChevronRight size={14}/></button></article>)}
    </div>
  </Page>;
}

function Transfers({ setModal }) {
  return <Page title="Переводы" subtitle="Быстрые и безопасные денежные операции" action={<button className="primary" onClick={() => setModal('transfer')}><Send size={16}/> Новый перевод</button>}>
    <div className="transfer-layout">
      <article className="panel transfer-main"><h2>Кому отправить</h2><div className="recipient-row">{['BS','ФМ','АА','+'].map((v,i)=><button key={i} onClick={() => i===3 ? setModal('recipient') : setModal('transfer')}><span>{v}</span><small>{['Бахром','Фарид','Алина','Новый'][i]}</small></button>)}</div><h2>Недавние переводы</h2>{transactions.slice(0,3).map((tx,i)=><div className="recent-row" key={i}><div className="tx-icon send">{tx.icon}</div><div><strong>{tx.name}</strong><span>{tx.detail}</span></div><b>{tx.amount}</b></div>)}</article>
      <article className="panel transfer-info"><ShieldCheck size={28}/><h3>Защищённый перевод</h3><p>Все операции проходят проверку безопасности. Демонстрационные переводы не изменяют реальные средства.</p></article>
    </div>
  </Page>;
}

function Payments({ flash }) {
  const items = [['Мобильная связь','МТС, Мегафон','phone'],['Коммунальные','Электричество, вода','utility'],['Интернет','ТВ и провайдеры','internet'],['Госуслуги','Налоги и пошлины','government']];
  return <Page title="Платежи" subtitle="Оплата услуг и регулярных платежей" action={<button className="secondary" onClick={() => flash('История платежей открыта')}><SlidersHorizontal size={16}/> Фильтр</button>}>
    <div className="payment-grid">{items.map(([title,sub,cls]) => <button className="payment-card" key={title} onClick={() => flash(`Раздел «${title}» открыт в демо-режиме`)}><div className={`payment-icon ${cls}`}>{cls==='phone'?<Smartphone/>:cls==='utility'?<Wifi/>:<ReceiptText/>}</div><div><strong>{title}</strong><span>{sub}</span></div><ChevronRight size={16}/></button>)}</div>
  </Page>;
}

function Cards({ flash }) {
  return <Page title="Карты" subtitle="Управление банковскими картами" action={<button className="primary" onClick={() => flash('Оформление карты доступно в полном режиме')}><Plus size={16}/> Новая карта</button>}>
    <div className="cards-layout"><article className="bank-card"><div className="bank-card-top"><Logo/><Wifi size={20}/></div><div className="chip"/><div className="card-number">•••• •••• •••• 2048</div><div className="card-bottom"><div><span>Держатель</span><strong>ALISHER B.</strong></div><div><span>Срок</span><strong>12/29</strong></div></div></article><article className="panel card-controls"><h2>Управление картой</h2>{[['Виртуальные платежи',true],['Международные платежи',true],['Бесконтактная оплата',true]].map(([name,on])=><button key={name} onClick={()=>flash(`${name}: настройка сохранена`)}><span>{name}</span><i className={on?'switch on':'switch'}><b/></i></button>)}<button className="danger" onClick={()=>flash('Карта временно заблокирована')}>Временно заблокировать</button></article></div>
  </Page>;
}

function Analytics({ range, setRange }) {
  return <Page title="Аналитика" subtitle="Обзор доходов и расходов" action={<div className="range-tabs">{['Неделя','Месяц','Год'].map(v=><button className={range===v?'active':''} key={v} onClick={()=>setRange(v)}>{v}</button>)}</div>}>
    <div className="analytics-grid"><article className="panel chart-card"><div className="panel-heading"><div><h2>Движение средств</h2><p>Доходы и расходы</p></div><div className="chart-total"><span>Баланс</span><strong>43 430 TJS</strong></div></div><div className="chart"><div className="grid-lines"><i/><i/><i/><i/></div><svg viewBox="0 0 700 220" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d8e69" stopOpacity=".22"/><stop offset="1" stopColor="#1d8e69" stopOpacity="0"/></linearGradient></defs><path d="M0,178 C70,155 95,165 140,128 C190,86 230,135 280,112 C330,88 360,100 410,67 C470,28 510,82 555,62 C620,36 655,48 700,24 L700,220 L0,220 Z" fill="url(#area)"/><path d="M0,178 C70,155 95,165 140,128 C190,86 230,135 280,112 C330,88 360,100 410,67 C470,28 510,82 555,62 C620,36 655,48 700,24" fill="none" stroke="#1d8e69" strokeWidth="4"/></svg><div className="axis"><span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span></div></div></article><article className="panel categories"><h2>Категории расходов</h2>{[['Продукты','38%','1 840'],['Переводы','26%','1 260'],['Жильё','18%','870'],['Прочее','18%','850']].map((x,i)=><div className="category" key={x[0]}><i className={`cat-${i}`}/><span>{x[0]}</span><b>{x[2]} TJS</b><strong>{x[1]}</strong></div>)}</article></div>
  </Page>;
}

function Savings({ setModal }) {
  return <Page title="Накопления" subtitle="Финансовые цели и копилки" action={<button className="primary" onClick={()=>setModal('saving')}><Plus size={16}/> Создать копилку</button>}>
    <div className="savings-grid"><article className="saving-card"><div className="saving-icon"><Home size={22}/></div><div><span>Новая квартира</span><strong>18 400 TJS</strong></div><div className="progress"><i style={{width:'61%'}}/></div><p><b>61%</b><span>из 30 000 TJS</span></p></article><article className="saving-card"><div className="saving-icon blue"><Globe2 size={22}/></div><div><span>Путешествие</span><strong>4 250 TJS</strong></div><div className="progress"><i style={{width:'42%'}}/></div><p><b>42%</b><span>из 10 000 TJS</span></p></article></div>
  </Page>;
}

function Support({ flash }) {
  return <Page title="Поддержка" subtitle="Мы всегда готовы помочь" action={<button className="primary" onClick={()=>flash('Новая заявка создана в демо-режиме')}><Plus size={16}/> Новое обращение</button>}>
    <div className="support-grid"><article className="panel"><h2>Частые вопросы</h2>{['Как заблокировать карту?','Как сделать перевод?','Как восстановить пароль?'].map(q=><button className="faq" key={q} onClick={()=>flash('Ответ открыт в справочном центре')}><span>{q}</span><ChevronRight size={16}/></button>)}</article><article className="panel support-channel"><div className="support-avatar"><UserRound/></div><h3>Онлайн-поддержка</h3><p>Ответ обычно приходит за 2 минуты</p><button className="primary" onClick={()=>flash('Чат поддержки открыт')}>Начать чат</button></article></div>
  </Page>;
}

function SettingsPage({ dark, setDark }) {
  return <Page title="Настройки" subtitle="Персональные параметры аккаунта"><div className="settings-grid"><article className="panel"><h2>Профиль</h2><div className="setting-row"><div><strong>Алишер Бозоров</strong><span>+992 93 555 20 20</span></div><ChevronRight/></div></article><article className="panel"><h2>Внешний вид</h2><div className="setting-row"><div><strong>Тёмная тема</strong><span>Использовать тёмную цветовую схему</span></div><button onClick={()=>setDark(v=>!v)} className={dark?'switch on':'switch'}><b/></button></div></article></div></Page>;
}

function Page({ title, subtitle, action, children }) {
  return <div className="content page-content"><section className="welcome"><div><p>{subtitle}</p><h1>{title}</h1></div>{action}</section>{children}</div>;
}

function Modal({ type, onClose, flash }) {
  const titles = { transfer:'Новый перевод', topup:'Пополнение', exchange:'Обмен валют', pay:'Оплата услуг', history:'История операций', transaction:'Детали операции', demo:'Демонстрационный режим', account:'Новый счёт', details:'Банковские реквизиты', recipient:'Новый получатель', saving:'Новая копилка' };
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('Бахром Саидов');
  const demo = type === 'demo';
  return <div className="modal-backdrop" onMouseDown={(e)=>e.target===e.currentTarget&&onClose()}><section className="modal"><div className="modal-heading"><h2>{titles[type]||'Операция'}</h2><IconButton label="Закрыть" onClick={onClose}><X size={18}/></IconButton></div>
    {demo ? <div className="demo-modal"><div className="demo-badge"><ShieldCheck size={24}/></div><h3>Вы используете Demo Mode</h3><p>Все данные тестовые. Финансовые операции не изменяют реальные средства и не отправляются в банковские системы.</p><button className="primary" onClick={onClose}>Понятно</button></div> :
    type === 'history' ? <div className="modal-history">{transactions.map((tx,i)=><div className="recent-row" key={i}><div className="tx-icon send">{tx.icon}</div><div><strong>{tx.name}</strong><span>{tx.detail}</span></div><b>{tx.amount}</b></div>)}</div> :
    type === 'transaction' ? <div className="transaction-details"><div className="detail-status"><Check/><span>Выполнено</span></div><dl><div><dt>Получатель</dt><dd>Бахром Саидов</dd></div><div><dt>Сумма</dt><dd>245,00 TJS</dd></div><div><dt>Дата</dt><dd>20 дек 2026, 10:42</dd></div><div><dt>ID операции</dt><dd>SB-260122-5841</dd></div></dl></div> :
    type === 'details' ? <div className="details-box"><label>IBAN</label><strong>TJ32 0000 0001 2048 7391</strong><label>BIC / SWIFT</label><strong>SOMB TJ22</strong><button className="primary" onClick={()=>{navigator.clipboard?.writeText('TJ320000000120487391'); flash('Реквизиты скопированы')}}>Скопировать реквизиты</button></div> :
    <div className="operation-form">
      {(type==='transfer'||type==='recipient')&&<label>Получатель<select value={recipient} onChange={e=>setRecipient(e.target.value)}><option>Бахром Саидов</option><option>Фарид Мухаммадов</option><option>Алина Бозорова</option></select></label>}
      {type==='saving'?<><label>Название копилки<input placeholder="Например, отпуск"/></label><label>Целевая сумма<div className="amount-input"><input placeholder="0"/><span>TJS</span></div></label></>:
      type==='account'?<><label>Валюта счёта<select><option>TJS — Таджикский сомони</option><option>USD — Доллар США</option><option>EUR — Евро</option></select></label></>:
      <><label>{type==='exchange'?'Вы отдаёте':'Сумма'}<div className="amount-input"><input value={amount} onChange={e=>setAmount(e.target.value)} inputMode="decimal" placeholder="0"/><span>{type==='exchange'?'TJS':'TJS'}</span></div></label>{type==='exchange'&&<><div className="exchange-arrow"><ArrowLeftRight size={16}/></div><label>Вы получите<div className="amount-input"><input value={amount ? (Number(amount)/10.32).toFixed(2) : ''} readOnly/><span>USD</span></div></label></>}</>}
      <button className="primary full" disabled={type==='account'||type==='saving'?false:!amount && type!=='recipient' && type!=='topup'} onClick={()=>{flash(type==='saving'||type==='account'?'Настройка сохранена в демо-режиме':'Операция подготовлена для серверной проверки'); onClose();}}>{type==='transfer'||type==='recipient'?'Продолжить':type==='exchange'?'Проверить обмен':type==='saving'||type==='account'?'Сохранить':'Продолжить'}</button>
    </div>}
  </section></div>;
}

createRoot(document.getElementById('root')).render(<App />);
