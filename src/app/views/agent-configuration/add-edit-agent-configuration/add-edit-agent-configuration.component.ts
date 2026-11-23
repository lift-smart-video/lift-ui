// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from 'src/app/shared/services/data/data.service';
import { NotifyService } from 'src/app/shared/services/notify/notify.service';

@Component({
  selector: 'app-add-edit-agent-configuration',
  templateUrl: './add-edit-agent-configuration.component.html',
  styleUrls: ['./add-edit-agent-configuration.component.scss']
})
export class AddEditAgentConfigurationComponent {

  agentConfiguration = {
    macAddress: null as any,
    agentId: null as any,
    agentSchedule: null as any,
    configurationCheckSchedule: null as any,
    sslVerification: false,
    forceProcess: false,
    hasScheduleUpdated: false,
    blacklistedIps: null as any
  }

  constructor(private dataService: DataService, private router: Router, private notify: NotifyService) { }

  goToAgentConfiguration() {
    this.router.navigate(['/liftui/agentConfiguration']);
  }

  disableSaveButton() {
    if (this.agentConfiguration.macAddress == null || this.agentConfiguration.macAddress == '') {
      return true;
    } else if (this.agentConfiguration.agentId == null || this.agentConfiguration.agentId == '') {
      return true;
    } else if (this.agentConfiguration.agentSchedule == null || this.agentConfiguration.agentSchedule == '') {
      return true;
    } else if (this.agentConfiguration.configurationCheckSchedule == null || this.agentConfiguration.configurationCheckSchedule == '') {
      return true;
    }
    return false;
  }

  saveAgentConfiguration() {
    this.dataService.saveAgentConfiguration(this.agentConfiguration).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.notify.show({ title: 'SUCCESS', description: 'Agent Configuration saved successfully!', timestamp: new Date() });
          this.router.navigate(['/liftui/agentConfiguration']);
        } else {
          this.notify.show({ title: 'ERROR', description: 'Unable to save Agent Configuration. Please try after some time.', timestamp: new Date() });
        }
      }, (err: any) => {
        console.log(err);
        this.notify.show({ title: 'ERROR', description: 'Unable to save Agent Configuration. Please try after some time.', timestamp: new Date() });
      }
    );
  }

}
