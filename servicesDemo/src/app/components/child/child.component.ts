import { Component, OnInit } from '@angular/core';
import { InteractionService } from 'src/app/interaction.service';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.scss']
})
export class ChildComponent implements OnInit {

  constructor(private _interactionService:InteractionService) { }

  ngOnInit(): void {
    this._interactionService.teacherMessage$
    .subscribe(
      message=>{
        if(message === 'Good Morning'){
          alert('Good Morning teacher');
        }else if(message === 'Well Done'){
          alert('Thank you teacher.')
        }
      }
    )
  }

}
