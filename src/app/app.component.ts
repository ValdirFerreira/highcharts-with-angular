import { Component ,OnInit } from '@angular/core';

import * as Highcharts from 'highcharts';



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent  implements OnInit {
  title = 'project-charts';


  ngOnInit(): void {
    this.inicializarGraficos();
  }


  inicializarGraficos() {
    Highcharts.chart('container-colunas', {
      chart: {
        type: 'column'
      },
      title: {
        text: 'Corn vs wheat estimated production for 2023'
      },
      subtitle: {
        text:
          'Source: <a target="_blank" ' +
          'href="https://www.indexmundi.com/agriculture/?commodity=corn">indexmundi</a>'
      },
      xAxis: {
        categories: ['USA', 'China', 'Brazil', 'EU', 'Argentina', 'India'],
        crosshair: true,
        accessibility: {
          description: 'Countries'
        }
      },
      yAxis: {
        min: 0,
        title: {
          text: '1000 metric tons (MT)'
        }
      },
      tooltip: {
        valueSuffix: ' (1000 MT)'
      },
      plotOptions: {
        column: {
          pointPadding: 0.2,
          borderWidth: 0
        }
      },
      series: [
        {
          name: 'Corn',
          data: [387749, 280000, 129000, 64300, 54000, 34300]
        },
        {
          name: 'Wheat',
          data: [45321, 140000, 10000, 140500, 19500, 113500]
        }
      ]
    });


    Highcharts.chart('container-charts-2', {
    chart: {
        type: 'areaspline'
    },
    title: {
        text: 'Moose and deer hunting in Norway, 2000 - 2024'
    },
    subtitle: {
        text: 'Source: <a href="https://www.ssb.no/jord-skog-jakt-og-fiskeri/jakt" target="_blank">SSB</a>'
    },
    legend: {
        layout: 'vertical',
        align: 'left',
        verticalAlign: 'top',
        x: 120,
        y: 70,
        floating: true,
        borderWidth: 1,
        backgroundColor: 'var(--highcharts-background-color, #ffffff)'
    },
    xAxis: {
        // Highlight the last years where moose hunting quickly deminishes
        plotBands: [{
            from: 2020,
            to: 2023,
            color: 'rgba(68, 170, 213, .2)'
        }]
    },
    yAxis: {
        title: {
            text: 'Quantity'
        }
    },
    tooltip: {
        shared: true,
        headerFormat: '<b>Hunting season starting autumn {point.x}</b><br>'
    },
    credits: {
        enabled: false
    },
    plotOptions: {
        series: {
            pointStart: 2000
        },
        areaspline: {
            fillOpacity: 0.5
        }
    },
    series: [{
        name: 'Moose',
        data:
            [
                38000,
                37300,
                37892,
                38564,
                36770,
                36026,
                34978,
                35657,
                35620,
                35971,
                36409,
                36435,
                34643,
                34956,
                33199,
                31136,
                30835,
                31611,
                30666,
                30319,
                31766,
                29278,
                27487,
                26007
            ]
    }, {
        name: 'Deer',
        data:
            [
                22534,
                23599,
                24533,
                25195,
                25896,
                27635,
                29173,
                32646,
                35686,
                37709,
                39143,
                36829,
                35031,
                36202,
                35140,
                33718,
                37773,
                42556,
                43820,
                46445,
                50048,
                52804,
                49317,
                52490
            ]
    }]




  });



const options: Highcharts.Options = {

  chart: {
    type: 'pie',
    events: {
      render() {
        const chart = this as Highcharts.Chart;
        const series = chart.series[0];

        // Calcula total automaticamente
        const total = series.points.reduce((sum, p) => sum + (p.y || 0), 0);

        // Cria label central se não existir       

        const label = (chart as any).customLabel;

        label.attr({
          text: `Total<br/><strong>${total}%</strong>`
        });

        const x = series.center[0] + chart.plotLeft;
        const y =
          series.center[1] +
          chart.plotTop -
          label.getBBox().height / 2;

        label.attr({ x, y });

        label.css({
          fontSize: `${series.center[2] / 10}px`
        });
      }
    }
  },


  tooltip: {
    pointFormat: '<b>{point.percentage:.0f}%</b>'
  },

  legend: { enabled: true },

  plotOptions: {
    pie: {
      allowPointSelect: true,
      cursor: 'pointer',
      borderRadius: 8,
      innerSize: '75%',
      dataLabels: [
        {
          enabled: true,
          distance: 20,
          format: '{point.name}'
        },
        {
          enabled: true,
          distance: -15,
          format: '{point.percentage:.0f}%',
          style: {
            fontSize: '0.9em'
          }
        }
      ]
    }
  },

  series: [
    {
      type: 'pie',
      name: 'Participação',
   
      data: [
        { name: 'Marca A', y: 30 },
        { name: 'Marca B', y: 25 },
        { name: 'Marca C', y: 20 },
        { name: 'Marca D', y: 25 }
      ]
    }
  ],

  credits: { enabled: false }
};

Highcharts.chart(
  document.getElementById('container-charts-3')!,
  options
);



  }



}
