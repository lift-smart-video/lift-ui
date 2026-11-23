// SPDX-FileCopyrightText: 2026 Ericsson AB
//
// SPDX-License-Identifier: MIT

import { HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NestedTreeControl } from '@angular/cdk/tree';
import { MatTreeNestedDataSource } from '@angular/material/tree';
import { DataService } from 'src/app/shared/services/data/data.service';

// Tree node for the role/privilege hierarchy. Replaces EDS HierarchyChart.
interface HierarchyNode {
  label: string;
  children?: HierarchyNode[];
}

@Component({
  selector: 'app-view-detailed-user-details',
  templateUrl: './view-detailed-user-details.component.html',
  styleUrls: ['./view-detailed-user-details.component.scss']
})
export class ViewDetailedUserDetailsComponent implements OnInit {

  details: any;

  treeControl = new NestedTreeControl<HierarchyNode>(node => node.children);
  dataSource = new MatTreeNestedDataSource<HierarchyNode>();

  constructor(private route: ActivatedRoute, private dataService: DataService) {
    this.route.queryParams.subscribe(params => {
      this.details = params['details'];
    });
  }

  hasChild = (_: number, node: HierarchyNode) => !!node.children && node.children.length > 0;

  ngOnInit(): void {
    if (!this.details) {
      console.log('no params');
      return;
    }

    let queryParams = new HttpParams();
    queryParams = queryParams.append('details', this.details);
    this.dataService.fetchDetailedUserDetails(queryParams).subscribe(
      (data: any) => {
        if (null != data && data.responseStatus == 'SUCCESS') {
          this.dataSource.data = this.buildTree(data.response);
        }
      }, (err) => {
        console.log(err);
      }
    );
  }

  // Build nested tree: User -> Roles -> Privileges.
  private buildTree(response: any): HierarchyNode[] {
    const roles: HierarchyNode[] = Object.keys(response).map(roleName => ({
      label: roleName,
      children: (response[roleName] as any[]).map(privilege => ({ label: privilege }))
    }));

    return [{ label: this.details, children: roles }];
  }

}
