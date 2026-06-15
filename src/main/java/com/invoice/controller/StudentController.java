package com.invoice.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class StudentController {

    @GetMapping(value = {"/","/login"})
    public String login() {
        return "login";
    }
	   
	@GetMapping(value = {"forgotPassword","/forgotPassword"})
	public String forgotPassword() {
		return "forgotPassword";
	}
	
	@GetMapping(value = {"resetPassword","/resetPassword"})
	public String resetPassword() {
		return "resetPassword";
	}
	
	@GetMapping(value = {"/userResetPassword"})
	public String userResetPassword() {
		return "UserResetPassword";
	}
	
	@GetMapping(value = {"changePassword","/changePassword"})
	public String changePassword() {
		return "ChangePassword";
	}
	
	@GetMapping(value = {"/customerMaster"})
	public String customerMaster() {
		return "CustomerMasterList";
	}
	
	@GetMapping(value = {"/editCustomer"})
	public String editCustomer() {
		return "CustomerMasterEdit";
	}
	@GetMapping(value = {"/addCustomer"})
	public String addCustomer() {
		return "CustomerMasterAdd";
	}
	
	@GetMapping(value = {"/addGst"})
	public String addGst() {
		return "addGst";
	}
	
	@GetMapping(value = {"/gstMaster"})
	public String gstMaster() {
		return "gstMaster";
	}
	
	@GetMapping(value = {"/editGst"})
	public String editGst() {
		return "editGst";
	}
	
	@GetMapping(value = {"/expenseCategoryMaster"})
	public String expenseCategoryMaster() {
		return "expenseCategoryMaster";
	}
	
	@GetMapping(value = {"/addExpenseCategory"})
	public String addExpenseCategory() {
		return "addExpenseCategory";
	}
	
	@GetMapping(value = {"/editExpenseCategory"})
	public String editExpenseCategory() {
		return "editExpenseCategory";
	}
	
	@GetMapping(value = {"/serviceMaster"})
	public String serviceMaster() {
		return "serviceMaster";
	}
	
	@GetMapping(value = {"/addService"})
	public String addService() {
		return "addService";
	}
	
	@GetMapping(value = {"/invoiceReport"})
	public String paidInvoiceReport() {
		return "paidInvoiceReport";
	}
	
	@GetMapping(value = {"/pendingInvoiceReport"})
	public String pendingInvoiceReport() {
		return "pendingInvoiceReport";
	}
	
	@GetMapping(value = {"/creditNoteReport"})
	public String creditNoteReport() {
		return "creditNoteReport";
	}
	
	@GetMapping(value = {"/invoiceGstReport"})
	public String invoiceGstReport() {
		return "invoiceGstReport";
	}
	
	@GetMapping(value = {"/creditNoteGstReport"})
	public String creditNoteGstReport() {
		return "creditNoteGstReport";
	}

	@GetMapping(value = {"/editService"})
	public String editService() {
		return "editService";
	}
	
	@GetMapping(value = {"/creditNoteMaster"})
	public String creditNoteMaster() {
		return "creditNoteMaster";
	}
	
	@GetMapping(value = {"/addCreditNote"})
	public String addCreditNote() {
		return "addCreditNote";
	}

	@GetMapping(value = {"/vendorMaster"})
	public String vendorMaster() {
		return "VendorMasterList";
	}
	
	@GetMapping(value = {"/addVendor"})
	public String addVendor() {
		return "VendorMasterAdd";
	}
	
	@GetMapping(value = {"/editVendor"})
	public String editVendor() {
		return "VendorMasterEdit";
	}
	@GetMapping(value = {"/invoice"})
	public String invoice() {
		return "invoice";
	}
	
	@GetMapping(value = {"/invoiceCreator"})
	public String invoiceCreator() {
		return "invoiceCreator";
	}
	
	@GetMapping(value = {"/editInvoice"})
	public String editInvoice() {
		return "editInvoice";
	}
	
	@GetMapping(value = {"/expenseCreation"})
	public String expenseCreation() {
		return "expenseCreation";
	}
	
	@GetMapping(value = {"/expenseCreationAdd"})
	public String expenseCreationAdd() {
		return "expenseCreationAdd";
	}
	
	
	@GetMapping(value = {"/editCreditNote"})
	public String editCreditNote() {
		return "editCreditNote";
	}
	
	@GetMapping(value = {"/expenseCreationEdit"})
	public String expenseCreationEdit() {
		return "expenseCreationEdit";
	}
	
	@GetMapping(value = {"/journalList"})
	public String journalList() {
		return "journalList";
	}
	
	@GetMapping(value = {"/ledgerReport"})
	public String ledgerReport() {
		return "ledgerReport";
	}
	
	@GetMapping(value = {"emailPage","/emailPage"})
	public String emailPage() {
		return "user.emailPage";
	}
	
	@GetMapping(value = {"emailPageForCreditNote","/emailPageForCreditNote"})
	public String emailPageForCreditNote() {
		return "user.emailPageForCreditNote";
	}

//RInventory
	
	@GetMapping(value = {"/addPurchase"})
	public String addPurchase() {
		return "PurchaseMasterAdd";
	}
	
	@GetMapping(value = {"/listPurchase"})
	public String listPurchase() {
		return "PurchaseMasterList";
	}
	
	@GetMapping(value = {"/listMaterial"})
	public String listMaterial() {
		return "MaterialIn";
	}
	
	@GetMapping(value = {"/addMaterialIn"})
	public String addMaterialIn() {
		return "MaterialInAdd";
	}

	@GetMapping(value = {"/viewMaterial"})
	public String viewMaterial() {
		return "MaterialInView";
	}
	
	@GetMapping(value = {"/viewGrn"})
	public String viewGrn() {
		return "GRNView";
	}
	
	@GetMapping(value = {"/listSales"})
	public String listSales() {
		return "SalesMasterList";
	}
	
	@GetMapping(value = {"/viewSales"})
	public String viewSales() {
		return "SalesMasterView";
	}
	
	@GetMapping(value = {"/editSales"})
	public String editSales() {
		return "SalesMasterEdit";
	}
	
	@GetMapping(value = {"/addSales"})
	public String addSales() {
		return "SalesMasterAdd";
	}
	
	@GetMapping(value = {"/viewPurchase"})
	public String viewPurchase() {
		return "PurchaseMasterView";
	}
	
	@GetMapping(value = {"/editPurchase"})
	public String editPurchase() {
		return "PurchaseMasterEdit";
	}
	
	
	
	@GetMapping(value = {"/viewBilling"})
	public String viewBilling() {
		return "BillingView";
	}
	
	@GetMapping(value = {"/addBilling"})
	public String addBilling() {
		return "BillingAdd";
	}
	
	@GetMapping(value = {"/listBilling"})
	public String listBilling() {
		return "BillingList";
	}
	
	
	@GetMapping(value = {"/productCategoryMaster"})
	public String productCategoryMaster() {
		return "ProductCategoryMasterList";
	}
	
	@GetMapping(value = {"/addProductCategory"})
	public String addProductCategory() {
		return "ProductCategoryMasterAdd";
	}
	@GetMapping(value = {"/editProductCategory"})
	public String editProductCategory() {
		return "ProductCategoryMasterEdit";
	}
	
	
	  @GetMapping(value = {"/rmMaster"})
	  public String rmMaster() 
	  {
		  return  "RmMasterList";		  
	  }
	  
	  
	  @GetMapping(value = {"/addRmMaster"}) 
	  public String addRmMaster() 
	  {
	  return "RmMasterAdd"; 
	  }
	  
	  @GetMapping(value = {"/editRmMaster"}) 
	  public String editRmMaster()
	  { return "RmMasterEdit"; 
	  }
	  
	
	
	  @GetMapping(value = {"/fgMaster"})
	  public String fgMaster() 
	  {
		  return  "FgMasterList";		  
	  }
	  
	  
	  @GetMapping(value = {"/userMaster"})
	  public String userMaster() 
	  {
		  return  "UserMasterList";		  
	  }
	  
	  
	  @GetMapping(value = {"/addUserMaster"})
	  public String addUserMaster() 
	  {
		  return  "UserMasterAdd";		  
	  }
	  @GetMapping(value = {"/editUserMaster"})
	  public String editUserMaster() 
	  {
		  return  "UserMasterEdit";		  
	  }
	  
	  
	  @GetMapping(value = {"/addFgMaster"}) 
	  public String addFgMaster() 
	  {
	  return "FgMasterAdd"; 
	  }
	  
	  @GetMapping(value = {"/editFgMaster"}) 
	  public String editFgMaster()
	  { return "FgMasterEdit"; 
	  }
	 
	 
	
	
	
	@GetMapping(value = {"/productMaster"})
	public String productMaster() {
		return "ProductMasterList";
	}
	
	@GetMapping(value = {"/addProduct"})
	public String addProduct() {
		return "ProductMasterAdd";
	}
	
	@GetMapping(value = {"/editProduct"})
	public String editProduct() {
		return "ProductMasterEdit";
	}
	
	@GetMapping(value = {"/inventoryReport"})
	public String inventoryReport() {
		return "ReportInventory";
	}
	
	@GetMapping(value = {"/purchaseReport"})
	public String purchaseReport() {
		return "ReportPurchase";
	}
	
	@GetMapping(value = {"/salesReport"})
	public String salesReport() {
		return "ReportSales";
	}
	
	
	@GetMapping(value = {"/productRevMaster"})
	public String productRevMaster() {
		return "ProductRevMasterList";
	}
	
	@GetMapping(value = {"/dashBoard"})
	public String dashBoard() {
		return "dashBoard";
	}
	
	@GetMapping(value = {"/index"})
	public String index() {
		return "index";
	}
	
	@GetMapping(value = {"/samplepage"})
	public String samplepage() {
		return "sample-page";
	}
	@GetMapping(value = {"/usermst"})
	public String usermst() {
		return "user-mst";
	}
	@GetMapping(value = {"/currentInventory"})
	public String currentInventory() {
		return "CurrentInventory";
	}
}
