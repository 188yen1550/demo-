import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { HttpService } from './@services/http.service';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    RouterLink,
    RouterLinkActive,
    FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  locationData!: any;
  locationArray: Array<any> = [];
  element!: any;
  type!: any;
  time!: any;

  constructor(private httpService: HttpService) { }
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.httpService.getApi('https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-077?Authorization=CWA-2103A9C9-9DCB-497F-90DC-52942EBC0358')

      .subscribe((res: any) => {
        console.log(res.records.Locations[0]);
        this.locationData = res.records.Locations[0].Location;
      });
  }
  go2(data: any) {
    this.element = data;
    this.type=this.element.WeatherElement;
    console.log(this.type)
  };
  go3(data2: any) {
      this.time = data2.Time;
  }
}
