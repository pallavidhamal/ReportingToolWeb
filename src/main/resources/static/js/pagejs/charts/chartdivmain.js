var chartdivmainloaderval = false;
	
$('#chartdivmainSubmit').on('click', function(){
	 var chartdivmainStartdate = $('#chartdivmainStartdate').val();
	 var chartdivmainEndDate = $('#chartdivmainEndDate').val();
	 getChartDataOnLoad(chartdivmainStartdate, chartdivmainEndDate);
});


function getChartDataOnLoad(startDate, endDate){
	 // api call
	var form_data={
		"fromdt": startDate,
		"todt": endDate
	}

	$.post({
		url: server_url + "report/getColorCountByDateRange",
		//url: 'http://192.168.0.212:8081/inventoryApi/api/v1/report/getColorCountByDateRange',
	 	contentType: "application/json",
		data : JSON.stringify(form_data),
		 headers: authHeader,
		success : function(response) {
			chartdivmainloaderval = true;
			if(response.status == "OK") {
				//console.log("response ok",response);
			}
			else if(response.status == "UNAUTHORIZED"){
				errorBlock("#error_block","Invalid Credentials");
			}
			else{
				alert("Please try again");
			}
			
			if(response.payload.length === 0){
				$('#chartdivmain').hide();
				$('#chartdivmainLine').show();
			}else{
				$('#chartdivmain').show();
				$('#chartdivmainLine').hide();
			}
			
			
		    // Themes begin
		    am4core.useTheme(am4themes_animated);
		    am4core.color("#ff0000");
		    // Themes end

		    var chartmain = am4core.create("chartdivmain", am4charts.XYChart);
		    chartmain.hiddenState.properties.opacity = 0; // this creates initial fade-in
			
		    chartmain.data = response.payload;
		    
				

		    let valArr2 = [];
		    for(let i = 0; i < chartmain.data.length; i++){
		    	let maxArrVal2 = chartmain.data[i].value1 + chartmain.data[i].value2 + chartmain.data[i].value3 + chartmain.data[i].value4 + chartmain.data[i].value5 + chartmain.data[i].value6;
		    	valArr2.push(maxArrVal2);
		    }
			let maxYaxisVal2 = Math.max(...valArr2);

		    chartmain.colors.step = 1;
		    chartmain.padding(30, 30, 10, 30);
		    chartmain.legend = new am4charts.Legend();

		    var categoryAxisMain = chartmain.xAxes.push(new am4charts.CategoryAxis());
		    categoryAxisMain.dataFields.category = "report_date";
		    categoryAxisMain.renderer.grid.template.location = 0;

		    var valueAxisMain = chartmain.yAxes.push(new am4charts.ValueAxis());
		    valueAxisMain.min = 0;
		    valueAxisMain.max = maxYaxisVal2;
		    valueAxisMain.strictMinMax = true;
		    valueAxisMain.calculateTotals = true;
		    valueAxisMain.renderer.minWidth = 50;

		    var seriesMain6 = chartmain.series.push(new am4charts.ColumnSeries());
		    seriesMain6.columns.template.width = am4core.percent(80);
		    seriesMain6.columns.template.tooltipText =
		      "{name}: {valueY}";
		    seriesMain6.name = "Red";
		    seriesMain6.dataFields.categoryX = "report_date";
		    seriesMain6.dataFields.valueY = "red";
		  // seriesMain6.dataFields.valueYShow = "totalPercent";
		    seriesMain6.dataItems.template.locations.categoryX = 0.5;
		    seriesMain6.stacked = true;
		    seriesMain6.tooltip.pointerOrientation = "vertical";

		    seriesMain6.columns.template.adapter.add("fill", function(fill, target) {
		    	return am4core.color("#e92323"); //red e92323
		    });

		    var bulletMain6 = seriesMain6.bullets.push(new am4charts.LabelBullet());
		    bulletMain6.interactionsEnabled = false;
		    bulletMain6.label.text = "{valueY}";
		    bulletMain6.label.fill = am4core.color("#ffffff");
		    bulletMain6.locationY = 0.5;

		    var seriesMain1 = chartmain.series.push(new am4charts.ColumnSeries());
		    seriesMain1.columns.template.width = am4core.percent(80);
		    seriesMain1.columns.template.tooltipText =
		      "{name}: {valueY}";
		    seriesMain1.name = "Orange";
		    seriesMain1.dataFields.categoryX = "report_date";
		    seriesMain1.dataFields.valueY = "orange";
		   // seriesMain1.dataFields.valueYShow = "totalPercent";
		    seriesMain1.dataItems.template.locations.categoryX = 0.5;
		    seriesMain1.stacked = true;
		    seriesMain1.tooltip.pointerOrientation = "vertical";

		    seriesMain1.columns.template.adapter.add("fill", function(fill, target) {
		    	 return am4core.color("#FF7C00"); //orange
		    });

		    var bulletMain1 = seriesMain1.bullets.push(new am4charts.LabelBullet());
		    bulletMain1.interactionsEnabled = false;
		    bulletMain1.label.text = "{valueY.}";
		    bulletMain1.label.fill = am4core.color("#ffffff");
		    bulletMain1.locationY = 0.5;

		    var seriesMain2 = chartmain.series.push(new am4charts.ColumnSeries());
		    seriesMain2.columns.template.width = am4core.percent(80);
		    seriesMain2.columns.template.tooltipText =
		      "{name}: {valueY}";
		    seriesMain2.name = "Brown";
		    seriesMain2.dataFields.categoryX = "report_date";
		    seriesMain2.dataFields.valueY = "brown";
		   // seriesMain2.dataFields.valueYShow = "totalPercent";
		    seriesMain2.dataItems.template.locations.categoryX = 0.5;
		    seriesMain2.stacked = true;
		    seriesMain2.tooltip.pointerOrientation = "vertical";
		    seriesMain2.columns.template.adapter.add("fill", function(fill, target) {
		    	 return am4core.color("#7e3f03"); //brown
		    });

		    var bulletMain2 = seriesMain2.bullets.push(new am4charts.LabelBullet());
		    bulletMain2.interactionsEnabled = false;
		    bulletMain2.label.text = "{valueY}";
		    bulletMain2.locationY = 0.5;
		    bulletMain2.label.fill = am4core.color("#ffffff");

		    var seriesMain3 = chartmain.series.push(new am4charts.ColumnSeries());
		    seriesMain3.columns.template.width = am4core.percent(80);
		    seriesMain3.columns.template.tooltipText =
		      "{name}: {valueY}";
		    seriesMain3.name = "Yellow";
		    seriesMain3.dataFields.categoryX = "report_date";
		    seriesMain3.dataFields.valueY = "yellow";
		  //  seriesMain3.dataFields.valueYShow = "totalPercent";
		    seriesMain3.dataItems.template.locations.categoryX = 0.5;
		    seriesMain3.stacked = true;
		    seriesMain3.tooltip.pointerOrientation = "vertical";
		    seriesMain3.columns.template.adapter.add("fill", function(fill, target) {
		        return am4core.color("#cfca26"); //yellow
		    });

		    var bulletMain3 = seriesMain3.bullets.push(new am4charts.LabelBullet());
		    bulletMain3.interactionsEnabled = false;
		    bulletMain3.label.text = "{valueY}";
		    bulletMain3.locationY = 0.5;
		    bulletMain3.label.fill = am4core.color("#ffffff");

		    var seriesMain4 = chartmain.series.push(new am4charts.ColumnSeries());
		    seriesMain4.columns.template.width = am4core.percent(80);
		    seriesMain4.columns.template.tooltipText =
		      "{name}: {valueY}";
		    seriesMain4.name = "Green";
		    seriesMain4.dataFields.categoryX = "report_date";
		    seriesMain4.dataFields.valueY = "green";
		   // seriesMain4.dataFields.valueYShow = "totalPercent";
		    seriesMain4.dataItems.template.locations.categoryX = 0.5;
		    seriesMain4.stacked = true;
		    seriesMain4.tooltip.pointerOrientation = "vertical";
		    seriesMain4.columns.template.adapter.add("fill", function(fill, target) {
		        return am4core.color("#3ab507"); // green
		    });

		    var bulletMain4 = seriesMain4.bullets.push(new am4charts.LabelBullet());
		    bulletMain4.interactionsEnabled = false;
		    bulletMain4.label.text = "{valueY}";
		    bulletMain4.locationY = 0.5;
		    bulletMain4.label.fill = am4core.color("#ffffff");

		    var seriesMain5 = chartmain.series.push(new am4charts.ColumnSeries());
		    seriesMain5.columns.template.width = am4core.percent(80);
		    seriesMain5.columns.template.tooltipText =
		      "{name}: {valueY}";
		    seriesMain5.name = "Blue";
		    seriesMain5.dataFields.categoryX = "report_date";
		    seriesMain5.dataFields.valueY = "blue";
		   // seriesMain5.dataFields.valueYShow = "totalPercent";
		    seriesMain5.dataItems.template.locations.categoryX = 0.5;
		    seriesMain5.stacked = true;
		    seriesMain5.tooltip.pointerOrientation = "vertical";
		    seriesMain5.columns.template.adapter.add("fill", function(fill, target) {
		        
		        return am4core.color("#1160D7"); // blue
		    });

		    var bulletMain5 = seriesMain5.bullets.push(new am4charts.LabelBullet());
		    bulletMain5.interactionsEnabled = false;
		    bulletMain5.label.text = "{valueY}";
		    bulletMain5.locationY = 0.5;
		    bulletMain5.label.fill = am4core.color("#ffffff");

		    chartmain.scrollbarX = new am4core.Scrollbar();
			
		},
        error: function (error) {
	 		console.log(error.responseJSON)
    	if( error.responseJSON != undefined){
			errmssge=error.responseJSON.status;	
			console.log("err");
		}
		else{
			console.log("err");
     	} 
        }
	});
	
	
	
}
	


