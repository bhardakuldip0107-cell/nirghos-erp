// Utility for managing support tickets across Nirghos ERP & Super Admin
export const TICKETS_STORAGE_KEY = 'nirghos_support_tickets';

export const initialTickets = [
  {
    id: 'TCK-401',
    tenant: 'Morbi CeraTech Tiles',
    user: 'Kishorbhai Patel',
    phone: '+91 98791 00223',
    subject: 'E-way bill NIC portal timeout during bulk export sync',
    priority: 'High',
    status: 'Open',
    assignedTo: 'Kuldip (Lead Support)',
    date: '30 Nov 2026, 09:15 AM',
    description: 'During peak morning billing hours, bulk generating 45+ E-Way bills simultaneously causes NIC timeout 504 error on dispatch summary.',
    replies: [
      {
        sender: 'Kishorbhai Patel (Client)',
        text: 'Please check on urgent basis as 2 transport trucks are waiting at Morbi factory gate.',
        time: '30 Nov 2026, 09:15 AM'
      }
    ]
  },
  {
    id: 'TCK-400',
    tenant: 'Maruti Superstores',
    user: 'Ghanshyam Patel',
    phone: '+91 98251 22334',
    subject: 'Need help adding 2 new barcode thermal printer formats',
    priority: 'Medium',
    status: 'In Progress',
    assignedTo: 'Nirav (Support)',
    date: '29 Nov 2026, 04:30 PM',
    description: 'We recently purchased 2 TSC TE244 thermal label printers for grocery rack barcode tagging. Need 50x25mm twin label layout configured.',
    replies: [
      {
        sender: 'Ghanshyam Patel (Client)',
        text: 'Attached printer driver and label roll dimensions.',
        time: '29 Nov 2026, 04:30 PM'
      },
      {
        sender: 'Nirav (Support)',
        text: 'Hello Ghanshyamji, remote session scheduled via AnyDesk at 5:00 PM today.',
        time: '29 Nov 2026, 04:45 PM'
      }
    ]
  },
  {
    id: 'TCK-399',
    tenant: 'Krishna Textiles Pvt Ltd',
    user: 'Ashokbhai Sutariya',
    phone: '+91 98982 55667',
    subject: 'Custom fabric shrinkage calculation report in job work',
    priority: 'Low',
    status: 'Resolved',
    assignedTo: 'Tech Team',
    date: '27 Nov 2026, 11:00 AM',
    description: 'Requirement to calculate washing and dyeing shrinkage percentage automatically when job-work lot returns from processing mill.',
    replies: [
      {
        sender: 'Ashokbhai Sutariya (Client)',
        text: 'Can we get this column directly in grey to finish inventory register?',
        time: '27 Nov 2026, 11:00 AM'
      },
      {
        sender: 'Tech Team',
        text: 'Feature enabled in Settings > Job-Work > Formula customizer. Verified with Ashokbhai on call.',
        time: '28 Nov 2026, 02:15 PM'
      }
    ]
  }
];

export const getStoredTickets = () => {
  try {
    const saved = localStorage.getItem(TICKETS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.error('Failed to read tickets from localStorage:', err);
  }
  return initialTickets;
};

export const saveStoredTickets = (tickets) => {
  try {
    localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(tickets));
    window.dispatchEvent(new Event('nirghos_tickets_updated'));
  } catch (err) {
    console.error('Failed to save tickets to localStorage:', err);
  }
};

export const addNewTicket = (ticketData) => {
  try {
    const existing = getStoredTickets();
    const today = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const timeStr = today.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateStr = `${today.getDate()} ${months[today.getMonth()]} ${today.getFullYear()}, ${timeStr}`;

    const newId = `TCK-${Math.floor(402 + Math.random() * 500)}`;
    const newEntry = {
      id: newId,
      tenant: ticketData.tenant || ticketData.company || 'Client Workspace',
      user: ticketData.user || ticketData.name || 'Admin',
      phone: ticketData.phone || '+91 98000 00000',
      subject: ticketData.subject || 'Technical Support Request',
      priority: ticketData.priority || 'Medium',
      status: 'Open',
      assignedTo: ticketData.assignedTo || 'Kuldip (Lead Support)',
      date: dateStr,
      description: ticketData.description || 'Support ticket logged by tenant user.',
      replies: [
        {
          sender: `${ticketData.user || 'Client'} (Client)`,
          text: ticketData.description || 'Issue logged.',
          time: dateStr
        }
      ]
    };

    const updated = [newEntry, ...existing];
    saveStoredTickets(updated);
    return newEntry;
  } catch (err) {
    console.error('Failed to add new ticket:', err);
    return null;
  }
};
