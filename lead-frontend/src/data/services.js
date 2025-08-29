const services = [
    {
      slug: 'cctv-installation',
      title: 'CCTV Installation & AMC',
      emoji: '📹',
      short: 'Dome/Bullet IP Cameras, NVR/DVR, remote access, storage sizing, and maintenance.',
      points: [
        'Site survey & camera placement plan',
        'NVR/DVR configuration & mobile viewing',
        'PoE switches, UPS, and surge protection',
        'Cable routing, labeling, and rack dressing',
        'Annual maintenance with health reports'
      ],
      details: 'We deploy IP/Analog cameras, optimize bandwidth & storage with proper bitrate & retention planning, and set up secure remote viewing with user roles.'
    },
    {
      slug: 'server-setup',
      title: 'Server Setup (Windows/Linux)',
      emoji: '🖥️',
      short: 'On-prem servers, AD/DNS, file shares, backup, and virtualization (Proxmox/VMware).',
      points: [
        'Rack, UPS, cooling audit',
        'AD, DNS, DHCP, GPO setup',
        'RAID & backup strategy (local/off-site)',
        'Virtualization (KVM/Proxmox/VMware)',
        'Monitoring & alerting'
      ],
      details: 'Complete server room build-out including network, access control, and camera DVR/NVR isolation for security.'
    },
    {
      slug: 'networking-wifi',
      title: 'Networking & Wi-Fi',
      emoji: '📡',
      short: 'Structured cabling, L2/L3 switching, VLANs, Wi-Fi heat-maps, captive portal.',
      points: [
        'CAT6/6A cabling & fiber splicing',
        'Managed switches, VLANs, ACLs',
        'Dual-WAN routers & failover',
        'Controller-based Wi-Fi with heat-map',
        'Internet content filtering'
      ],
      details: 'From small offices to multi-floor campuses, we design resilient LAN/WLAN with proper documentation.'
    },
    {
      slug: 'biometric-access',
      title: 'Biometric & Access Control',
      emoji: '🧬',
      short: 'Attendance, door controllers, turnstiles, and reporting integration.',
      points: [
        'Controller & reader installation',
        'Door strikes, magnetic locks, exit buttons',
        'Time-attendance software setup',
        'Integration with HRMS (optional)',
        'Visitor management kiosk'
      ],
      details: 'Full access control solution with attendance analytics and compliance reports.'
    }
  ]
  
  export default services
  