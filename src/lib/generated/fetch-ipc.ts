// Generated from src-tauri/src/http_fetch.rs; do not edit. Regenerate: HAVOC_WRITE_BINDINGS=1 cargo test export_bindings

export type HavocUploadArgs = { url: string, field: string, filename: string, contentType?: string, dataBase64: string, headers?: { [key in string]: string }, timeoutMs?: number, };

export type HavocFetchResponse = { status: number, ok: boolean, body: string, assetPath?: string, contentType: string | null, headers: { [key in string]: string }, url: string | null, };
