
var chartdivloader = false;
//console.log("chart div auth", authHeader);
// Getting material dropdown list data 
	$.ajax({
	    type: 'GET',
	    url: server_url + "materialInfoData/getAllMaterialInfo",
	    //url: 'http://192.168.0.212:8081/inventoryApi/api/v1/materialInfoData/getAllMaterialInfo',
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	    	 $('#excessValueProduct').append(` <option value="All">All</option>`)
	      for(i = 0; i < response.payload.length; i++ ) {
	    	  $('#excessValueProduct').append(` <option value=${response.payload[i].materialCode}>${response.payload[i].materialCode}</option>`)
	      }
	      $('#excessValueProduct').val('All');
	      // make select searchable
	  		$('#excessValueProduct').selectize({
	  			sortField: 'text'
	  		});
	    },
	    error: function (error) {
	      console.log(error)
	      if (error.responseJSON != undefined) {
	    	  console.log("error undefined");
	      } else {
	    	  console.log("Server Error! Please contact administrator");
	      }
	    }
	  })

$('#chartdivSubmit').on('click', function(){
	var chartDivStartDate = $('#chartdivStartdate').val();
	var chartDivEndDate = $('#chartdivEndDate').val();
	loadChartDivData(chartDivStartDate, chartDivEndDate, $('#excessValueProduct').val());
})

var focusedYesterdayDate = new Date();
focusedYesterdayDate.setDate(focusedYesterdayDate.getDate() - 0);
var focusedSevenDate = new Date();
focusedSevenDate.setDate(focusedSevenDate.getDate() - 6);

var dateFormatYesterday =  focusedYesterdayDate.getFullYear() + '-' + ("0" + (focusedYesterdayDate.getMonth() + 1)).slice(-2) + '-' + ("0" + focusedYesterdayDate.getDate()).slice(-2);
$("#chartdivEndDate").val(dateFormatYesterday);

var dateFormatSeven =  focusedSevenDate.getFullYear() + '-' + ("0" + (focusedSevenDate.getMonth() + 1)).slice(-2) + '-' + ("0" + focusedSevenDate.getDate()).slice(-2);

$("#chartdivStartdate").val(dateFormatSeven);
loadChartDivData(dateFormatSeven, dateFormatYesterday);

function loadChartDivData(startDate, endDate, materialCode='All'){
    var chartdiv_form_data={
	    "fromdt": startDate,
	    "todt": endDate,
	    "materialCode": materialCode
	}
  //  console.log("chartdiv_form_data", chartdiv_form_data);
	$.post({
		url: server_url + "report/getExcessValuReportByProductAndDateRange",
		//url: 'http://192.168.0.212:8081/inventoryApi/api/v1/report/getExcessValuReportByProductAndDateRange',
	 	contentType: "application/json",
	 	 headers: authHeader,
		data : JSON.stringify(chartdiv_form_data),
		success : function(response) {
			chartdivloader = true;
			if(response.payload.length === 0){
				$('#chartdiv').hide();
				$('#chartdivLine').show();
			}else{
				$('#chartdiv').show();
				$('#chartdivLine').hide();
			}
			 // Themes begin
		    am4core.useTheme(am4themes_animated);
		    // Themes end

		    // Create chart instance
		    var chart = am4core.create("chartdiv", am4charts.XYChart);
		    chart.data = response.payload;

		    // Create axes
		    var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
		    categoryAxis.dataFields.category = "report_date";
		    categoryAxis.renderer.grid.template.location = 0;
		    categoryAxis.renderer.minGridDistance = 30;

		    categoryAxis.renderer.labels.template.adapter.add("dy", function(dy, target) {
		      if (target.dataItem && target.dataItem.index & 2 == 2) {
		        return dy + 25;
		      }
		      return dy;
		    });

		    var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());

		    // Create series
		    var series = chart.series.push(new am4charts.ColumnSeries());
		    series.dataFields.valueY = "excess_value";
		    series.dataFields.categoryX = "report_date";
		    series.name = "excess_value";
		    series.columns.template.tooltipText = "{categoryX}: [bold]{valueY}[/]";
		    series.columns.template.fillOpacity = 1;

		    var columnTemplate = series.columns.template;
		    columnTemplate.strokeWidth = 1;
		    columnTemplate.strokeOpacity = 1;

		    series.columns.template.adapter.add("fill", function(fill, target) {
		                 return am4core.color("#1160D7"); // bar color
		            });
		    chart.scrollbarX = new am4core.Scrollbar();
		},
        error: function (error) {
	 		console.log(error);
	}
});

}




   