import {Component, HostListener, OnDestroy, OnInit} from '@angular/core';
import {BreakpointObserver, Breakpoints} from '@angular/cdk/layout';
import {Observable, Subscription} from 'rxjs';
import {map, shareReplay} from 'rxjs/operators';
import {MenuTreeService} from "../menu-tree/menu-tree.service";
import {FlatNode} from "../../../model/menu/flat-node";
import {AuthService} from "../../../service/auth/auth.service";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-main-panel',
  templateUrl: './main-panel.component.html',
  styleUrls: ['./main-panel.component.css']
})
export class MainPanelComponent implements OnInit, OnDestroy {
  seletedDoc: FlatNode | null | undefined;
  selectDocSubscription: Subscription | undefined;

  // prevent page reload
  // @HostListener('window:beforeunload', ['$event'])
  // unloadNotification($event: any) {
  //   $event.returnValue = true;
  // }

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

  constructor(
    private breakpointObserver: BreakpointObserver,
    private menuTreeService: MenuTreeService,
    public auth: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    // this.router.routeReuseStrategy.shouldReuseRoute = function() { return false; };
  }

  ngOnInit(): void {
    this.selectDocSubscription = this.menuTreeService.selectedNodeSubscription.subscribe(
      value => {
        console.log('selectedNodeSubscription', value);
        this.seletedDoc = value;
        if (value != null && value.nodeData != null) {
          // if we navigate 2 doc and  flag is on turn off flag and dont navigate
          if(!this.menuTreeService.preselecButNotNavigate) {
            // param reloadList added to reload list by activating same route
            this.router.navigate(['/main', value.nodeData.projectId, value.nodeData.routeId, value.nodeData.docName],
              {queryParams: {'reloadList': new Date().getMilliseconds()}});
          }
          else
            this.menuTreeService.preselecButNotNavigate=false;
        }
      }
    );
  }

  ngOnDestroy(): void {
    if (this.selectDocSubscription)
      this.selectDocSubscription.unsubscribe();
  }


  getUserName() {
    // console.log('getUserName',this.auth.user.getValue())
    if(!this.auth.user.getValue())
      return '';

    return (this.auth.user.getValue()?.fio ? this.auth.user.getValue()?.fio : this.auth.user.getValue()?.un) + ' (' + this.auth.user.getValue()?.group + ')'
  }
}
