import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class IndexedDbService {
  private readonly databaseName = 'BeautyBookingApp';
  private readonly databaseVersion = 1;
  private dbPromise?: Promise<IDBDatabase>;

  async getAll<T>(storeName: string): Promise<T[]> {
    return this.run<T[]>(storeName, 'readonly', (store) => store.getAll());
  }

  async getById<T>(storeName: string, id: string): Promise<T | undefined> {
    return this.run<T | undefined>(storeName, 'readonly', (store) => store.get(id));
  }

  async put<T extends { id: string }>(storeName: string, value: T): Promise<T> {
    await this.transaction(storeName, (store) => store.put(value));
    return value;
  }

  async delete(storeName: string, id: string): Promise<void> {
    await this.transaction(storeName, (store) => store.delete(id));
  }

  async clear(storeName: string): Promise<void> {
    await this.transaction(storeName, (store) => store.clear());
  }

  async count(storeName: string): Promise<number> {
    return this.run<number>(storeName, 'readonly', (store) => store.count());
  }

  private async openDatabase(): Promise<IDBDatabase> {
    if (!this.dbPromise) {
      this.dbPromise = new Promise((resolve, reject) => {
        const request = indexedDB.open(this.databaseName, this.databaseVersion);

        request.onupgradeneeded = () => {
          const database = request.result;
          if (!database.objectStoreNames.contains('bookings')) {
            database.createObjectStore('bookings', { keyPath: 'id' });
          }
          if (!database.objectStoreNames.contains('professionals')) {
            database.createObjectStore('professionals', { keyPath: 'id' });
          }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error ?? new Error('Unable to open IndexedDB.'));
      });
    }

    return this.dbPromise;
  }

  private async run<T>(
    storeName: string,
    mode: IDBTransactionMode,
    requestFactory: (store: IDBObjectStore) => IDBRequest<T>
  ): Promise<T> {
    const database = await this.openDatabase();

    return new Promise<T>((resolve, reject) => {
      const transaction = database.transaction(storeName, mode);
      const request = requestFactory(transaction.objectStore(storeName));

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error ?? transaction.error ?? new Error('IndexedDB request failed.'));
      transaction.onerror = () => reject(transaction.error ?? new Error('IndexedDB transaction failed.'));
    });
  }

  private async transaction(
    storeName: string,
    requestFactory: (store: IDBObjectStore) => IDBRequest<any>
  ): Promise<void> {
    const database = await this.openDatabase();

    return new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(storeName, 'readwrite');
      const request = requestFactory(transaction.objectStore(storeName));

      request.onerror = () => reject(request.error ?? transaction.error ?? new Error('IndexedDB request failed.'));
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error('IndexedDB transaction failed.'));
    });
  }
}
