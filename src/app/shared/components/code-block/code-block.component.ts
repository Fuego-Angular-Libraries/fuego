import { Component, Input, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error';
}

@Component({
  selector: 'app-code-block',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './code-block.component.html',
  styleUrls: ['./code-block.component.css']
})
export class CodeBlockComponent implements OnDestroy {
  @Input() code: string = '';
  @Input() language: string = 'javascript';

  toasts: Toast[] = [];
  private destroy$ = new Subject<void>();
  private toastIdCounter = 0;

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  copyCode(button: any): void {
    if (!this.code) return;

    navigator.clipboard.writeText(this.code).then(() => {
      this.showToast('Code copied to clipboard', 'success');
      this.updateButtonState(button);
    }).catch(() => {
      this.showToast('Error copying code', 'error');
    });
  }

  private updateButtonState(button: HTMLElement): void {
    // Prevent multiple rapid clicks
    if (button.classList.contains('copied')) {
      return;
    }

    button.classList.add('copied');
    button.dataset['state'] = 'copied';

    // Use requestAnimationFrame to ensure DOM is updated before timeout
    requestAnimationFrame(() => {
      setTimeout(() => {
        button.classList.remove('copied');
        button.dataset['state'] = 'idle';
      }, 2000);
    });
  }

  private showToast(message: string, type: 'success' | 'error'): void {
    const id = this.toastIdCounter++;
    const toast: Toast = { id, message, type };
    this.toasts.push(toast);

    setTimeout(() => {
      this.removeToast(id);
    }, 2000);
  }

  private removeToast(id: number): void {
    this.toasts = this.toasts.filter(toast => toast.id !== id);
  }
}
