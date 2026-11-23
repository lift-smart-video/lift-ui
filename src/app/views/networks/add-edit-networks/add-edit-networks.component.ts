// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from 'src/app/shared/services/data/data.service';
import { NotifyService } from 'src/app/shared/services/notify/notify.service';

@Component({
  selector: 'app-add-edit-networks',
  templateUrl: './add-edit-networks.component.html',
  styleUrls: ['./add-edit-networks.component.scss']
})
export class AddEditNetworksComponent {

  constructor(private dataService: DataService, private router: Router, private notify: NotifyService) { }

  networkDetails = {
    network_id: null as any,
    plmn_id: null as any,
    snssai_id: null as any,
    visible: null as any
  }

  disableSaveButton() {
    if (this.networkDetails.network_id == null || this.networkDetails.network_id == '') {
      return true;
    } else if (this.networkDetails.visible == null) {
      return true;
    }
    return false;
  }

  saveNetworkDetails() {
    const payload = { ...this.networkDetails, visible: this.networkDetails.visible === true };
    this.dataService.addNetwork(payload).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.notify.show({ title: 'SUCCESS', description: 'Network added successfully!', timestamp: new Date() });
          this.router.navigate(['/liftui/networks']);
        }
      }, (err: any) => {
        console.log(err);
      }
    );
  }

}
