import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeAgo',
  standalone: true
})
export class TimeAgoPipe implements PipeTransform {
  transform(value: Date | string | number | null | undefined): string {
    if (!value) return '';
    
    const date = new Date(value);
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    
    if (seconds < 30) return 'just now';

    const intervals: { [key: string]: number } = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60
    };

    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInUnit);
      if (interval >= 1) {
        return rtf.format(-interval, unit as Intl.RelativeTimeFormatUnit);
      }
    }
    return 'just now';
  }
}
