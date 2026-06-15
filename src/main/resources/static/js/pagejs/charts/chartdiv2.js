
var chartdivtwoloader = false;

$('#chartdivTwoSubmit').on('click', function(){
	var chartdivTwoStartdate = $('#chartdivTwoStartdate').val();
    var chartdivTwoEndDate = $('#chartdivTwoEndDate').val();
    getChartTwoDataOnLoad(chartdivTwoStartdate, chartdivTwoEndDate);
})

var chartDivTwoYesterdayDate = new Date();
chartDivTwoYesterdayDate.setDate(chartDivTwoYesterdayDate.getDate() - 0);
var chartDivTwoSevenDate = new Date();
chartDivTwoSevenDate.setDate(chartDivTwoSevenDate.getDate() - 6);

var dateFormatChartDivTwo =  chartDivTwoYesterdayDate.getFullYear() + '-' + ("0" + (chartDivTwoYesterdayDate.getMonth() + 1)).slice(-2) + '-' + ("0" + chartDivTwoYesterdayDate.getDate()).slice(-2);
var dateFormatChartDivTwoSeven =  chartDivTwoSevenDate.getFullYear() + '-' + ("0" + (chartDivTwoSevenDate.getMonth() + 1)).slice(-2) + '-' + ("0" + chartDivTwoSevenDate.getDate()).slice(-2);

$("#chartdivTwoStartdate").val(dateFormatChartDivTwoSeven);
$("#chartdivTwoEndDate").val(dateFormatChartDivTwo);

getChartTwoDataOnLoad(dateFormatChartDivTwoSeven, dateFormatChartDivTwo);

function getChartTwoDataOnLoad(startDate, endDate){
	var chartdiv2_form_data={
	    "fromdt": startDate,
	    "todt": endDate
	}
		//console.log("chartdiv2_form_data", chartdiv2_form_data);
	$.post({
		url: server_url + "report/getValueInINROfItemsInEachColorCode",
		//url: "http://192.168.0.212:8081/inventoryApi/api/v1/report/getValueInINROfItemsInEachColorCode",
	 	contentType: "application/json",
	 	 headers: authHeader,
		data : JSON.stringify(chartdiv2_form_data),
		success : function(response) {
			//console.log("re", response);
			chartdivtwoloader = true;
			if(response.payload.length === 0){
				$('#chartdiv2').hide();
				$('#chartdivtwoLine').show();
			}else{
				$('#chartdiv2').show();
				$('#chartdivtwoLine').hide();
			}
			
		    // Themes begin
		    am4core.useTheme(am4themes_animated);
		    am4core.color("#ff0000");
		    // Themes end
		
		    var chart = am4core.create("chartdiv2", am4charts.XYChart);
		    chart.hiddenState.properties.opacity = 0; // this creates initial fade-in
			
		    chart.data = response.payload;
		  
		  	let valArr = [];
		    for(let i = 0; i < chart.data.length; i++){
		    	let maxArrVal = chart.data[i].value1 + chart.data[i].value2 + chart.data[i].value3 + chart.data[i].value4 + chart.data[i].value5;
		    	valArr.push(maxArrVal);
		    }
			let maxYaxisVal = Math.max(...valArr);
		    
		    chart.colors.step = 1;
		    chart.padding(30, 30, 10, 30);
		    chart.legend = new am4charts.Legend();
		
		    var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
		    categoryAxis.dataFields.category = "report_date";
		    categoryAxis.renderer.grid.template.location = 0;
		
		    var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
		    valueAxis.min = 0;
		    valueAxis.max = maxYaxisVal;
		    valueAxis.strictMinMax = true;
		    valueAxis.calculateTotals = true;
		    valueAxis.renderer.minWidth = 50; 
		
		
		    var series1 = chart.series.push(new am4charts.ColumnSeries());
		    series1.columns.template.width = am4core.percent(80);
		    series1.columns.template.tooltipText =
		      "{name}: {valueY}";
		    series1.name = "Orange";
		    series1.dataFields.categoryX = "report_date";
		    series1.dataFields.valueY = "orange_value";
		    //series1.dataFields.valueYShow = "totalPercent";
		    series1.dataItems.template.locations.categoryX = 0.5;
		    series1.stacked = true;
		    series1.tooltip.pointerOrientation = "vertical";
		
		    series1.columns.template.adapter.add("fill", function(fill, target) {
		        return am4core.color("#FF7C00"); //orange
		    });
		
		    var bullet1 = series1.bullets.push(new am4charts.LabelBullet());
		    bullet1.interactionsEnabled = false;
		 //   bullet1.label.text = "{valueY}";
		    bullet1.label.fill = am4core.color("#ffffff");
		    bullet1.locationY = 0.5;
		
		    var series2 = chart.series.push(new am4charts.ColumnSeries());
		    series2.columns.template.width = am4core.percent(80);
		    series2.columns.template.tooltipText =
		      "{name}: {valueY}";
		    series2.name = "Brown";
		    series2.dataFields.categoryX = "report_date";
		    series2.dataFields.valueY = "brown_value";
		   // series2.dataFields.valueYShow = "totalPercent";
		    series2.dataItems.template.locations.categoryX = 0.5;
		    series2.stacked = true;
		    series2.tooltip.pointerOrientation = "vertical";
		    series2.columns.template.adapter.add("fill", function(fill, target) {
		    	 return am4core.color("#7e3f03"); //brown
		    });
		
		    var bullet2 = series2.bullets.push(new am4charts.LabelBullet());
		    bullet2.interactionsEnabled = false;
		  //  bullet2.label.text = "{valueY}";
		    bullet2.locationY = 0.5;
		    bullet2.label.fill = am4core.color("#ffffff");
		
		    var series3 = chart.series.push(new am4charts.ColumnSeries());
		    series3.columns.template.width = am4core.percent(80);
		    series3.columns.template.tooltipText =
		      "{name}: {valueY}";
		    series3.name = "Yellow";
		    series3.dataFields.categoryX = "report_date";
		    series3.dataFields.valueY = "yellow_value";
		    //series3.dataFields.valueYShow = "totalPercent";
		    series3.dataItems.template.locations.categoryX = 0.5;
		    series3.stacked = true;
		    series3.tooltip.pointerOrientation = "vertical";
		    series3.columns.template.adapter.add("fill", function(fill, target) {
		        return am4core.color("#cfca26"); //yellow
		    });
		
		    var bullet3 = series3.bullets.push(new am4charts.LabelBullet());
		    bullet3.interactionsEnabled = false;
		  //  bullet3.label.text = "{valueY}";
		    bullet3.locationY = 0.5;
		    bullet3.label.fill = am4core.color("#ffffff");
		
		    var series4 = chart.series.push(new am4charts.ColumnSeries());
		    series4.columns.template.width = am4core.percent(80);
		    series4.columns.template.tooltipText =
		      "{name}: {valueY}";
		    series4.name = "Green";
		    series4.dataFields.categoryX = "report_date";
		    series4.dataFields.valueY = "green_value";
		   // series4.dataFields.valueYShow = "totalPercent";
		    series4.dataItems.template.locations.categoryX = 0.5;
		    series4.stacked = true;
		    series4.tooltip.pointerOrientation = "vertical";
		    series4.columns.template.adapter.add("fill", function(fill, target) {
		        return am4core.color("#3ab507"); //green
		    });
		
		    var bullet4 = series4.bullets.push(new am4charts.LabelBullet());
		    bullet4.interactionsEnabled = false;
		   // bullet4.label.text = "{valueY}";
		    bullet4.locationY = 0.5;
		    bullet4.label.fill = am4core.color("#ffffff");
		
		    var series5 = chart.series.push(new am4charts.ColumnSeries());
		    series5.columns.template.width = am4core.percent(80);
		    series5.columns.template.tooltipText =
		      "{name}: {valueY}";
		    series5.name = "Blue";
		    series5.dataFields.categoryX = "report_date";
		    series5.dataFields.valueY = "blue_value";
		   // series5.dataFields.valueYShow = "totalPercent";
		    series5.dataItems.template.locations.categoryX = 0.5;
		    series5.stacked = true;
		    series5.tooltip.pointerOrientation = "vertical";
		    series5.columns.template.adapter.add("fill", function(fill, target) {
		    	return am4core.color("#1160D7"); // blue
		    });
		
		    var bullet5 = series5.bullets.push(new am4charts.LabelBullet());
		    bullet5.interactionsEnabled = false;
		    //bullet5.label.text = "{valueY}";
		    bullet5.locationY = 0.5;
		    bullet5.label.fill = am4core.color("#ffffff");
		
		    chart.scrollbarX = new am4core.Scrollbar();
		    
				},
		        error: function (error) {
			 		console.log(error)
			 		console.log(error.responseJSON)
		        }
			});
}
