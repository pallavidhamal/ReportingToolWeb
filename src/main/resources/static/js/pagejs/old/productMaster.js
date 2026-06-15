var deleteId;
$(document).ready(function () {
 /* $.ajax({
    type: "GET",
    url: server_url + "categoryMaster/getAllExpenseCategoryList",
    enctype: "multipart/form-data",
    headers: authHeader,
    processData: false,
    contentType: false,
    data: null,
    success: function (response) {
	*/	
		
		
		
      var orderTable = $("#expenseCategoryMaster").DataTable({
        destroy: true,
        data: response.payload,
        dom: "lBfrtip",
        buttons: [
          {
            extend: "excel",
            filename: "expenseCategoryMaster",
            title: "",
            text: "Export to Excel",
            titleAttr: "Export to Excel",
            exportOptions: {
              columns: ":not(:last-child)",
            },
          },
        ],
        columns: [
          { data: "expenseCategoryName" },

          {
            data: null,
            render: function (data, type, row) {
              var id = data.expenseCategoryID;
              var action = `<a class="details-btn editExpensebtn" id=${id}>Edit</a> <a class="details-btn deleteExpensebtn" id=${id}>Delete</a>`;
              return action;
            },
          },
        ],
     /* });
    },

    error: function (error) {
      console.log(error);
      if (error.responseJSON != undefined) {
        console.log("error undefined");
      } else {
        console.log("Server Error! Please contact administrator");
      }
    },*/
  });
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
