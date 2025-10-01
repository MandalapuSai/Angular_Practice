import { Component, OnInit } from '@angular/core';
import { Api } from '../api';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  DataStore: any;
  sai = 1;

  ElementList: any = [];
  hidden = false;


  OptionList = [
    {
      userId: "1",
      title: "One"
    },
    {
      userId: "2",
      title: "Two"

    }, {
      userId: "3",
      title: "Three"

    },
    {
      userId: "4",
      title: "Four"

    }
  ]

  constructor(private ApiStack: Api) {
  }

  ngOnInit(): void {
    this.GetLoad()
  }

  GetLoad() {
    this.ApiStack.GetData().subscribe((item: any) => {
      this.DataStore = item;
      console.log(this.DataStore)
    })
  }

  Btn(event: any) {
    const selectedId = event.target.value;
    const selectedObj = this.OptionList.find(sai => sai.userId == selectedId);

    // own data binding
    // if (selectedObj) {
    //   this.ElementList = [selectedObj]; // make it an array for *ngFor
    //   this.hidden = true;              // show the table
    // }



    // api call data binding
    let obj = {
      title: "I am in love with someone",
      userId: selectedId
    };

    this.ApiStack.PostApi(obj).subscribe((item: any) => {
      this.hidden = true;            
      this.ElementList = [item];
      console.log(this.ElementList)
    })


  }


}
