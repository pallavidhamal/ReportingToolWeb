var deleteId;
$(document).ready(function () {
	
	
	
	
	
	
	var canvas = document.getElementById('myChart');
		var data = {
    labels: ["January", "February", "March", "April", "May", "June", "July"],
    datasets: [
        {
            label: "My First dataset",
            fill: false,
            lineTension: 0.1,
            backgroundColor: "rgba(75,192,192,0.4)",
            borderColor: "rgba(75,192,192,1)",
            borderCapStyle: 'butt',
            borderDash: [],
            borderDashOffset: 0.0,
            borderJoinStyle: 'miter',
            pointBorderColor: "rgba(75,192,192,1)",
            pointBackgroundColor: "#fff",
            pointBorderWidth: 1,
            pointHoverRadius: 5,
            pointHoverBackgroundColor: "rgba(75,192,192,1)",
            pointHoverBorderColor: "rgba(220,220,220,1)",
            pointHoverBorderWidth: 2,
            pointRadius: 5,
            pointHitRadius: 10,
            data: [65, 59, 80, 0, 56, 55, 40],
        }
    ]
};

function adddata(){
	myLineChart.data.datasets[0].data[7] = 60;
  myLineChart.data.labels[7] = "Newly Added";
  myLineChart.update();
}

var option = {
	showLines: true
};
var myLineChart = Chart.Line(canvas,{
	data:data,
  options:option
});






	
	
	/*
	
	
	
  $.ajax({
    type: "GET",
    url: server_url + "customer/get",
    enctype: "multipart/form-data",
    headers: authHeader,
    success: function (response) {
      console.log(response);
      var orderTable = $("#customerMaster").DataTable({
        destroy: true,
        data: response.payload,
        dom: "lBfrtip",
        buttons: [
          {
            extend: "excel",
            filename: "customerMaster",
            title: "",
            text: "Export to Excel",
            titleAttr: "Export to Excel",
            exportOptions: {
              columns: ":not(:last-child)",
            },
          },
        ],
        columns: [
          {
            data: function (data, type, dataToSet) {
              return data.fname + " " + data.lname + " / " + data.cname;
            },
          },
           { data: 'firstName' +'lastName'  },
          { data: "gsttype" },
          { data: "gstin" },
          { data: "phone" },

          {
            data: null,
            render: function (data, type, row) {
              var id = data.id;
              var action = `<a class="details-btn editCustomerbtn" id=${id}>Edit</a> <a class="details-btn deleteCustomerbtn delete-btn  mt-4  " id=${id}>Delete</a>`;
              return action;
            },
          },
        ],
      });
    },
    error: function (error) {
      console.log(error);
    },
  });
  // edit button
  // $(".editCustomerbtn").click(function(){
  $("#customerMaster").on("click", ".editCustomerbtn", function () {
    var editId = $(this).attr("id");
  //  localStorage.setItem("dataId", editId);

   // window.location.href = contextPath + `/editCustomer`;
    window.location.href = contextPath+ `editCustomer?id=`+editId;
  });

  //DELETE modal button , modal call
  //$(".deleteCustomerbtn").click(function(){
  $("#customerMaster").on("click", ".deleteCustomerbtn", function () {
    deleteId = $(this).attr("id");
    console.log("deleteID-" + deleteId);
    $("#delCustomer").modal("show");
  });

  // Delete api call
  $("#customerDel").on("click", function (e) {
    console.log("in click " + deleteId);
    $.ajax({
      type: "GET",
      url:
        server_url +
        `customerMaster/deleteCustomerInfoDetailsByCustomerId/${deleteId}`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {
        console.log("API CALLING OF DELETE");
        $("#success_block").empty();
        $("#success_block").show();
        $("#success_block").append("Customer Deleted!");
        setTimeout(function () {
          $("#success_block").hide();
        }, 3000);
        setTimeout(function () {
          location.reload(true);
        }, 500);
        //location.reload(true);
      },
      error: function (error) {
        console.log(error);
      },
    });
  });*/
});
