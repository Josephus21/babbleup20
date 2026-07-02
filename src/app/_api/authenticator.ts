import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthenticatorApi {

  constructor(private http: HttpClient) { }

  resourceTypeList(){
    return this.http.get(environment.apiAuthenticator + 'resource-type/list', {withCredentials: true})
  }

  resourceTypeStore(data:any){
    return this.http.post(environment.apiAuthenticator + 'resource-type/store', data, {withCredentials: true})
  }

  actionList(){
    return this.http.get(environment.apiAuthenticator + 'action/list', {withCredentials: true})
  }

  actionStore(data:any){
    return this.http.post(environment.apiAuthenticator + 'action/store', data, {withCredentials: true})
  }

  groupList(){
    return this.http.get(environment.apiAuthenticator + 'group/list', {withCredentials: true})
  }

  groupStore(data:any){
    return this.http.post(environment.apiAuthenticator + 'group/store', data, {withCredentials: true})
  }

  defaultPolicySet(){
    return this.http.post(environment.apiAuthenticator + 'policy-set/defaultPolicySet', {withCredentials: true})
  }

  getDefaultPolicySet(){
    return this.http.get(environment.apiAuthenticator + 'policy-set/getDefaultPolicySet', {withCredentials: true})
  }
  
}
