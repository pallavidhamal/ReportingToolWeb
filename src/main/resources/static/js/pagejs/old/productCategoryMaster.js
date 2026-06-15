var deleteId;
$(document).ready(function () {
  /*$.ajax({
    type: "GET",
    url: server_url + "categoryMaster/getAllExpenseCategoryList",
    enctype: "multipart/form-data",
    headers: authHeader,
    processData: false,
    contentType: false,
    
    data: null,
    success: function (response) { */
    
   var data = [{"catName": "Ball Balves"},
{"catName": "Cable"}
,{"catName": "CI Fitting Material"}
,{"catName": "Column Pipes"}
,{"catName": "CPVC FITTING"}
,{"catName": "CPVC PIPES"}
,{"catName": "Crop Cover"}
,{"catName": "Electrical Parts"}
,{"catName": "ELECTRIC MOTORS"}
,{"catName": "Electronic Parts"}
,{"catName": "Fitting Material"}
,{"catName": "Garden Pipes"}
,{"catName": "GI Fitting Material"}
,{"catName": "GI Pipes"}
,{"catName": "HDPE Pipe"}
,{"catName": "Hose Pipe"}
,{"catName": "Labour Charges"}
,{"catName": "LD PIPE"}
,{"catName": "M Seal"}
,{"catName": "MS Fitting Material"}
,{"catName": "PLASTIC TARPAULIN"}
,{"catName": "PVC Fitting"}
,{"catName": "PVC Pipes"}
,{"catName": "Rassi"}
,{"catName": "Self Priming Monoblock & Mini Monoblock"}
,{"catName": "Services"}
,{"catName": "Solution"}
,{"catName": "S S Fitting Material"}
,{"catName": "SWR FITTING"}
,{"catName": "Texmo Spare Parts"}
,{"catName": "UPVC Fitting Material"}
,{"catName": "UPVC Pipes"}
,{"catName": "Water Tank"}];
    
    
    
      var orderTable = $("#ProductCategoryMaster").DataTable({
        destroy: true,
      //  data: response.payload,
        data: data,
        dom: "lBfrtip",
        buttons: [
          {
            extend: "excel",
            filename: "ProductCategoryMaster",
            title: "",
            text: "Export to Excel",
            titleAttr: "Export to Excel",
            exportOptions: {
              columns: ":not(:last-child)",
            },
          },
        ],
        columns: [
          { data: "catName" },

          {
            data: null,
            render: function (data, type, row) {
              //var id = data.expenseCategoryID;
               var id = "";
              var action = `<a class="details-btn editExpensebtn" id=${id}>Edit</a> <a class="details-btn deleteExpensebtn" id=${id}>Delete</a>`;
              return action;
            },
          },
        ],
      });
   /* },

    error: function (error) {
      console.log(error);
      if (error.responseJSON != undefined) {
        console.log("error undefined");
      } else {
        console.log("Server Error! Please contact administrator");
      }
    },
  });*/
  // $(".editExpensebtn").click(function(){
  $("#expenseCategoryMaster").on("click", ".editExpensebtn", function () {
    var editId = $(this).attr("id");
 //   localStorage.setItem("dataId", editId);

  //  window.location.href = contextPath + `/editExpenseCategory`;
window.location.href = contextPathUrl+ `/editExpenseCategory?id=`+editId;
  });

  //DELETE MODAL
  // $(".deleteExpensebtn").click(function(){
  $("#expenseCategoryMaster").on("click", ".deleteExpensebtn", function () {
    console.log("you are in delete");
    deleteId = $(this).attr("id");

    console.log("delete  Id--- " + deleteId);

    $("#delExpenseCategory").modal("show");
  });

  // Delete api call
  $("#delExpCategoryBtn").on("click", function (e) {
    console.log("delete  Id " + deleteId);
    $.ajax({
      type: "GET",
      url:
        server_url +
        `categoryMaster/deleteExpenseCategoryByCategoryID/${deleteId}`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {
        console.log("API CALLING OF DELETE");
        $("#success_block").empty();
        $("#success_block").show();
        $("#success_block").append("Expense Category Deleted!");
        setTimeout(function () {
          $("#success_block").hide();
        }, 3000);
        setTimeout(function () {
          location.reload(true);
        }, 500);
      },
      error: function (error) {
        console.log(error);
      },
    });
  });
});
