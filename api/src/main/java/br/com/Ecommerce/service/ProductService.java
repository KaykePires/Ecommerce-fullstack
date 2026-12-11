package br.com.Ecommerce.service;

import br.com.Ecommerce.dto.request.ProductRequest;
import br.com.Ecommerce.dto.response.ProductResponse;
import br.com.Ecommerce.dto.response.ProductVariantResponse;
import br.com.Ecommerce.entity.Product;
import br.com.Ecommerce.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private ProductResponse toResponse(Product product) {
        List<ProductVariantResponse> result = product.getVariants().stream()
                .map(productVariant -> new ProductVariantResponse(productVariant.getId(), productVariant.getFinish(), productVariant.getQuantity(), productVariant.getImageURL()))
                .toList();

        return new ProductResponse(product.getId(), product.getName(), product.getDescription(), product.getCategory(), product.getValue(), product.getBadge(), product.getDateCreated(), result) ;
    }

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public ProductResponse save(Product product){
        return toResponse(productRepository.save(product)); // Salvando um Produto
    }

    public ProductResponse findById(Long id){

        Optional<Product> product = productRepository.findById(id);

        if (product.isPresent()){
            return toResponse(product.get());
        }else {
            throw new RuntimeException("Produto não encontrado");
        }
    }

    public List<ProductResponse> findAllProduct(){
        List<ProductResponse> result = productRepository.findAll().stream().map(this::toResponse).toList();
      return result;
    }

    public void delete(Long Id){
        Optional<Product> product = productRepository.findById(Id);

        if (product.isPresent()){
            productRepository.deleteById(Id);
        }else {
            throw new RuntimeException("Produto não encontrado");
        }
    }

    public ProductResponse  update(Long id, ProductRequest updatedproduct){
        Product product = productRepository.findById(id).orElseThrow(() -> new RuntimeException("Produto não encontrado"));
        product.setName(updatedproduct.name());
        product.setDescription(updatedproduct.description());
        product.setCategory(updatedproduct.category());
        product.setValue(updatedproduct.value());
        product.setBadge(updatedproduct.badge());
        return toResponse(productRepository.save(product));
    }
}


