import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-sentsho-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './sentsho-home.html',
  styleUrl: './sentsho-home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SentshoHome {
  readonly menuOpen = signal(false);
  readonly emailReady = signal(false);
  readonly year = new Date().getFullYear();
  readonly imagePath = 'images/sentsho/';
  readonly email = 'modisana123@sentshomi.co.za';
  readonly phone = '+27715562236';

  readonly services = [
    { number: '01', title: 'Hardware & software', image: 'hardware.webp', alt: 'Laptop and illuminated keyboard', description: 'The right tools for the way you work. IT hardware, accessories and software for everyday performance.', tags: ['Hardware supply', 'Software sales'], icon: 'M3 4h18v12H3z M8 21h8 M12 16v5' },
    { number: '02', title: 'Enterprise applications', image: 'workplace.webp', alt: 'Business applications running on office monitors', description: 'Business challenges, thoughtfully solved. Systems analysis, development and implementation built around your operations.', tags: ['Systems development', 'Databases'], icon: 'm8 8-4 4 4 4 m8-8 4 4-4 4 m-3-11-2 22' },
    { number: '03', title: 'Infrastructure & support', image: 'infrastructure.webp', alt: 'Technician working on network infrastructure', description: 'Keep your business connected. Installation, maintenance and technical support for your critical IT environment.', tags: ['Networks', '24/7 support'], icon: 'M3 3h18v7H3z M3 14h18v7H3z M7 6.5h.01 M7 17.5h.01 M12 10v4' },
    { number: '04', title: 'Mobile applications', image: 'team.webp', alt: 'IT specialists working with connected devices', description: 'Bring your services closer to your customers with applications designed around real business needs.', tags: ['Application development', 'Business solutions'], icon: 'M7 2h10v20H7z M10 18h4' },
    { number: '05', title: 'IT resource consulting', image: 'consulting.webp', alt: 'IT professional using a laptop in a data centre', description: 'Expertise when it matters. Consultants, systems analysts and IT specialists supporting your next move.', tags: ['IT consulting', 'Project management'], icon: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 3a4 4 0 0 1 0 8 M22 21v-2a4 4 0 0 0-3-3.87 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0' },
    { number: '06', title: 'Domains & web hosting', image: 'connected-world.webp', alt: 'Connected city skyline and global network', description: 'A home for your business online. Domain and web hosting services, backed by ongoing technical support.', tags: ['Domain services', 'Web hosting'], icon: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M3 12h18 M12 3a18 18 0 0 1 0 18 18 18 0 0 1 0-18' },
  ];

  readonly expertise = [
    { title: 'Plan & advise', items: ['IT consulting', 'Systems analysis', 'Project management', 'Business planning and development', 'Planning and organisation'] },
    { title: 'Build & implement', items: ['Systems development', 'Database management', 'Applications development', 'Business solutions delivery', 'Business solution implementation'] },
    { title: 'Connect & protect', items: ['Hardware, accessories and software', 'ICT management services', 'Information security services', 'ICT services support management', 'Data centre services', 'Communication networks', 'LAN and desktop'] },
  ];
  readonly industries = ['Retail', 'Pharmaceuticals', 'Construction', 'Civil & maintenance', 'Project management'];
  readonly locations = ['Johannesburg · Headquarters', 'Durban', 'East London', 'Cape Town', 'Bloemfontein', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'Northern Cape', 'North West', 'Western Cape'];
  // Selected technology names shown in the supplied profile. No certification claim is implied.
  readonly technologies = ['Microsoft', 'Dell Technologies', 'HP', 'HPE', 'Lenovo', 'Huawei', 'IBM', 'ASUS', 'Logitech', 'TP-Link', 'Hikvision', 'Eaton'];
  readonly benefits = [
    { title: 'Fresh thinking. Practical solutions.', description: 'A young, vibrant and innovative business with a deep understanding of the IT industry.' },
    { title: 'Your business comes first.', description: 'A reliable, customer-centric approach, with solutions shaped around your needs.' },
    { title: 'Progress with purpose.', description: 'A commitment to serving previously disadvantaged communities and helping South African businesses move forward.' },
  ];
  enquiry = { name: '', email: '', service: '', message: '' };

  closeMenu(): void { this.menuOpen.set(false); }

  @HostListener('document:keydown.escape')
  onEscape(): void { this.closeMenu(); }

  selectService(service: string): void {
    this.enquiry.service = service;
    this.emailReady.set(false);
    this.closeMenu();
  }

  prepareEmail(form: NgForm): void {
    if (form.invalid || !this.enquiry.name.trim() || !this.enquiry.message.trim()) {
      form.control.markAllAsTouched();
      return;
    }
    const { name, email, service, message } = this.enquiry;
    const subject = `Website enquiry: ${service}`;
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\nService: ${service}\n\n${message.trim()}`;
    window.location.href = `mailto:${this.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.emailReady.set(true);
  }
}
