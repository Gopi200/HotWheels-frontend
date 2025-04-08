import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { firstValueFrom } from "rxjs";

@Injectable({
	providedIn: "root"
})
export class RequestHandlerService {
	public constructor(private httpClient: HttpClient) {}

	/**
	 * Sends a request to the backend akin to a fetch request.
	 * @param endpoint The endpoint on the backend this request is hitting
	 * @param method The HTTP verb to be used for this request
	 * @param options An object with optional extra options for a request
	 * @param options.body The request body for the types of requests that can contain one
	 * @param options.headers Optional extra request headers
	 * @param options.params Search parameters
	 * @returns A http response containing a generic body
	 * @author Robin Walthuis
	 */
	public async fetch<T>(
		endpoint: string,
		method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
		options?: {
			body?: unknown;
			headers?: HttpHeaders | Record<string, string | string[]>;
			params?: HttpParams | Record<string, string | number | boolean | readonly (string | number | boolean)[]>;
		}
	): Promise<HttpResponse<T>> {
		let response: HttpResponse<T>;

		try {
			response = await firstValueFrom(
				this.httpClient.request<T>(method, "http://localhost:3002" + endpoint, { withCredentials: true, responseType: "json", observe: "response", reportProgress: false, ...options })
			);
		} catch (err) {
			const error: HttpErrorResponse = err as HttpErrorResponse;
			response = new HttpResponse<T>({ body: error.error, headers: error.headers, status: error.status, statusText: error.statusText, url: error.url! });
		}

		return response;
	}
}
