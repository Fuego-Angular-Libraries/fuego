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
      this.showToast('Elemento copiado en el portapapeles', 'success');
      this.updateButtonState(button);
    }).catch(() => {
      this.showToast('Error al copiar', 'error');
    });
  }

  private updateButtonState(button: HTMLElement): void {
    const originalText = button.innerHTML;
    button.classList.add('copied');
    button.innerHTML = '✓';

    setTimeout(() => {
      button.classList.remove('copied');
      button.innerHTML = originalText;
    }, 2000);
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
