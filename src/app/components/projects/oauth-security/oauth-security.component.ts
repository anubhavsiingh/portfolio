import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-oauth-security',
  templateUrl: './oauth-security.component.html',
  styleUrls: ['./oauth-security.component.css']
})
export class OauthSecurityComponent implements OnInit {
  clientName: string = '';
  clientType: string = '';
  clientId: string = '';
  clientSecret: string = '';
  redirectUris: string = '';
  grantTypes: string[] = [];
  scopes: string[] = [];
  registrationStatus: string = '';
  registrationMessage: string = '';

  scopesInput: string = 'read:users, write:posts';
  redirectUrisInput: string = 'http://localhost:3000/callback';

  formData = {
    clientName: '',
    clientType: '',
    grantTypes: [] as string[],
    scopes: [] as string[],
    redirectUris: [] as string[]
  };

  constructor(private router: Router, private http: HttpClient) { }

  ngOnInit(): void {
  }

  back(): void {
    this.router.navigate(['work']);
  }

  toggleGrantType(grantType: string): void {
    const index = this.formData.grantTypes.indexOf(grantType);
    if (index > -1) {
      this.formData.grantTypes.splice(index, 1);
    } else {
      this.formData.grantTypes.push(grantType);
    }
  }

  registerClient(): void {
    // Validate required fields
    if (!this.formData.clientName || !this.formData.clientType || 
        this.formData.grantTypes.length === 0 || !this.scopesInput || !this.redirectUrisInput) {
      this.registrationMessage = 'Please fill all required fields';
      this.registrationStatus = 'error';
      return;
    }

    // Parse scopes and redirect URIs
    this.formData.scopes = this.scopesInput.split(',').map(s => s.trim()).filter(s => s);
    this.formData.redirectUris = this.redirectUrisInput.split(',').map(s => s.trim()).filter(s => s);

    // Make API call
    const payload = {
      clientName: this.formData.clientName,
      clientType: this.formData.clientType,
      grantTypes: this.formData.grantTypes,
      scopes: this.formData.scopes,
      redirectUris: this.formData.redirectUris
    };

    console.log('Registering client with payload:', payload);

    // Simulate API call - Replace with actual HTTP service
    this.makeOAuthRequest(payload);
  }

  private makeOAuthRequest(payload: any): void {
    const apiUrl = 'http://localhost:8080/api/admin/clients';
    
    console.log('=== OAuth Client Registration ===');
    console.log('API URL:', apiUrl);
    console.log('Payload:', payload);
    console.log('Request Headers: Content-Type: application/json');
    console.log('===================================');

    this.http.post<any>(apiUrl, payload).subscribe(
      (response) => {
        // Success - 201 Created
        console.log('✓ Success Response (201 Created):', response);
        
        this.registrationStatus = 'success';
        this.registrationMessage = `✓ Client "${response.clientName}" registered successfully!`;
        
        // Store the response data from backend
        this.clientName = response.clientName;
        this.clientType = response.clientType;
        this.clientId = response.clientId;
        this.clientSecret = response.clientSecret;
        this.redirectUris = response.redirectUris[0] || '';
        this.grantTypes = response.grantTypes;
        this.scopes = response.scopes;

        console.log('Client Info Stored:', {
          clientName: this.clientName,
          clientType: this.clientType,
          clientId: this.clientId,
          grantTypes: this.grantTypes,
          scopes: this.scopes
        });
      },
      (error) => {
        console.error('✗ Error Response Details:');
        console.error('Status:', error.status);
        console.error('Status Text:', error.statusText);
        console.error('Error Message:', error.message);
        console.error('Full Error:', error);
        
        if (error.error) {
          console.error('Error Body:', error.error);
        }

        this.registrationStatus = 'error';
        
        if (error.status === 0) {
          this.registrationMessage = '✗ Network Error: Unable to reach backend. Make sure the OAuth server is running on http://localhost:8080';
        } else if (error.status === 400) {
          this.registrationMessage = `✗ Bad Request (400): ${error.error?.message || 'Invalid request parameters'}`;
        } else if (error.status === 500) {
          this.registrationMessage = `✗ Server Error (500): ${error.error?.message || 'Internal server error'}`;
        } else {
          this.registrationMessage = `✗ Error (${error.status}): ${error.error?.message || error.statusText || 'Unable to connect to backend'}`;
        }
      }
    );
  }

  private resetForm(): void {
    this.formData = {
      clientName: '',
      clientType: '',
      grantTypes: [],
      scopes: [],
      redirectUris: []
    };
    this.scopesInput = 'read:users, write:posts';
    this.redirectUrisInput = 'http://localhost:3000/callback';
    this.registrationMessage = '';
    this.registrationStatus = '';
    this.clientName = '';
    this.clientId = '';
    this.clientSecret = '';
    this.redirectUris = '';
    this.grantTypes = [];
    this.scopes = [];
  }

  launchDemo(): void {
    if (this.clientName) {
      alert(`Launching OAuth demo with client: ${this.clientName}`);
      // Demo functionality would be implemented here
    } else {
      alert('Please configure a client first');
    }
  }

  copyToClipboard(text: string, field: string): void {
    navigator.clipboard.writeText(text).then(() => {
      alert(`${field} copied to clipboard!`);
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  }
}

