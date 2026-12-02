package com.stockinventory.supplier.controller;
import com.stockinventory.supplier.dto.SupplierRequest; import com.stockinventory.supplier.entity.Supplier; import com.stockinventory.supplier.service.SupplierService;
import jakarta.validation.Valid; import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/suppliers")
public class SupplierController {
 private final SupplierService service; public SupplierController(SupplierService s){service=s;}
 @GetMapping public List<Supplier> all(){return service.all();}
 @GetMapping("/{id}") public Supplier get(@PathVariable Long id){return service.get(id);}
 @PostMapping public Supplier create(@Valid @RequestBody SupplierRequest r){return service.save(r);}
 @PutMapping("/{id}") public Supplier update(@PathVariable Long id,@Valid @RequestBody SupplierRequest r){return service.update(id,r);}
 @DeleteMapping("/{id}") public void delete(@PathVariable Long id){service.delete(id);}
}
