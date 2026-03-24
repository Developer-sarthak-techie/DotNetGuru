import { Topic } from "@/types";

export const topics: Topic[] = [
  {
    id: "oop-concepts",
    slug: "oop-concepts",
    title: "OOP Concepts",
    subtitle: "Pillars of Object-Oriented Programming in C#",
    category: "fundamentals",
    difficulty: "intermediate",
    icon: "Layers",
    color: "from-blue-500 to-cyan-500",
    glowColor: "rgba(25, 147, 255, 0.4)",
    tags: ["C#", "OOP", "Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
    estimatedReadTime: 12,
    definition:
      "Object-Oriented Programming (OOP) is a paradigm that organizes code around objects — entities that bundle state (fields) and behavior (methods). C# is a fully object-oriented language built on four pillars: Encapsulation, Inheritance, Polymorphism, and Abstraction.",
    deepExplanation: `OOP in C# is not just syntax — it's a design philosophy that shapes how maintainable and scalable your codebase will be.

**Encapsulation** is about hiding internal state and exposing only what's necessary. In C#, you achieve this through access modifiers (private, protected, internal, public) and properties. A class should own its data and control how it's mutated — never expose raw fields publicly if the value has business rules.

**Inheritance** allows a class to inherit behavior and state from a parent class. While powerful, inheritance can be overused. The modern approach favors composition over inheritance — prefer building classes that *have* other objects rather than classes that *are* other objects. In .NET, you can only inherit from one class, but implement multiple interfaces.

**Polymorphism** comes in two flavors: compile-time (method overloading) and runtime (method overriding via virtual/override). Runtime polymorphism is what makes the Liskov Substitution Principle work — you can treat a derived class instance as a base class reference and call the correct overridden method at runtime.

**Abstraction** is about showing the *what* while hiding the *how*. Abstract classes and interfaces serve different purposes: abstract classes provide a partial implementation with a shared base, while interfaces define a pure contract. Since C# 8.0, interfaces can have default implementations, blurring this distinction somewhat.

The key interview insight: senior developers know that OOP is a tool, not a religion. They know when to use inheritance vs. composition, when a pure function is better than an object method, and how OOP principles align with SOLID.`,
    realWorldExample: {
      scenario: "Building a payment processing system for an e-commerce platform",
      explanation:
        "You define an abstract PaymentProcessor base class with an abstract ProcessPayment() method. Concrete classes like StripeProcessor, PayPalProcessor, and BankTransferProcessor extend it. Your OrderService depends on the abstract PaymentProcessor — at runtime, the correct implementation is injected by the DI container. This is polymorphism (different processors called via the same interface), abstraction (OrderService doesn't know how payment works), and encapsulation (each processor hides its API keys and logic).",
    },
    codeExamples: [
      {
        title: "Encapsulation with Properties",
        language: "csharp",
        description: "Controlling how data is accessed and mutated",
        code: `public class BankAccount
{
    private decimal _balance;
    private readonly List<string> _transactionHistory = new();

    public decimal Balance => _balance; // Read-only external access

    public string AccountNumber { get; init; } // Set only at creation

    public void Deposit(decimal amount)
    {
        if (amount <= 0)
            throw new ArgumentException("Deposit amount must be positive.");
        
        _balance += amount;
        _transactionHistory.Add($"Deposit: +{amount:C}");
    }

    public void Withdraw(decimal amount)
    {
        if (amount > _balance)
            throw new InvalidOperationException("Insufficient funds.");
        
        _balance -= amount;
        _transactionHistory.Add($"Withdrawal: -{amount:C}");
    }

    public IReadOnlyList<string> GetHistory() => _transactionHistory.AsReadOnly();
}`,
      },
      {
        title: "Polymorphism in Action",
        language: "csharp",
        description: "Runtime dispatch with virtual/override",
        code: `public abstract class PaymentProcessor
{
    public abstract Task<PaymentResult> ProcessAsync(PaymentRequest request);
    
    protected virtual string GetProviderName() => "Unknown";
    
    public async Task<PaymentResult> ProcessWithLoggingAsync(PaymentRequest request)
    {
        Console.WriteLine($"Processing via {GetProviderName()}...");
        var result = await ProcessAsync(request);
        Console.WriteLine($"Result: {result.Status}");
        return result;
    }
}

public class StripeProcessor : PaymentProcessor
{
    private readonly IStripeClient _client;
    
    public StripeProcessor(IStripeClient client) => _client = client;

    protected override string GetProviderName() => "Stripe";

    public override async Task<PaymentResult> ProcessAsync(PaymentRequest request)
    {
        var charge = await _client.Charges.CreateAsync(new ChargeCreateOptions
        {
            Amount = (long)(request.Amount * 100),
            Currency = request.Currency,
            Source = request.Token,
        });
        return new PaymentResult(charge.Status == "succeeded", charge.Id);
    }
}

// Usage - OrderService only knows about the abstraction
public class OrderService
{
    private readonly PaymentProcessor _processor;
    
    public OrderService(PaymentProcessor processor) // DI injects the right one
        => _processor = processor;
    
    public async Task CompleteOrderAsync(Order order)
    {
        var result = await _processor.ProcessWithLoggingAsync(order.ToPaymentRequest());
        if (!result.Success) throw new PaymentFailedException(result.TransactionId);
        order.MarkAsPaid(result.TransactionId);
    }
}`,
      },
    ],
    commonMistakes: [
      "Exposing public fields instead of properties — you lose the ability to add validation later without breaking API contracts.",
      "Deep inheritance hierarchies (3+ levels) — they become brittle and hard to reason about. Favor composition.",
      "Misusing inheritance for code reuse (e.g., LoggingBase) instead of using interfaces + decorators.",
      "Not sealing classes that aren't designed for inheritance — anyone extending them can break invariants.",
      "Overriding without calling base.Method() when the base has important logic (or calling it when you shouldn't).",
    ],
    interviewQuestions: [
      {
        question: "What's the difference between an abstract class and an interface in C#?",
        answer:
          "Abstract classes can have state (fields), constructors, and partial implementations. They model an 'is-a' relationship with shared base behavior. Interfaces define a pure contract (since C# 8.0 they can have default implementations). A class can implement many interfaces but only inherit one class. Use abstract classes when subclasses share common implementation; use interfaces when you want to define capability across unrelated types.",
        level: "intermediate",
        tags: ["abstraction", "interface", "abstract class"],
      },
      {
        question: "Can you explain the Liskov Substitution Principle and how it relates to OOP?",
        answer:
          "LSP states that objects of a derived class must be substitutable for objects of the base class without breaking program correctness. In C#: if you have a List<PaymentProcessor> and iterate over it calling ProcessAsync(), every concrete type (Stripe, PayPal) must honor the contract — same inputs produce semantically equivalent outputs, no hidden precondition strengthening. Violation example: a ReadOnlyCollection extending Collection but throwing NotSupportedException on Add() — it breaks the contract.",
        level: "advanced",
        tags: ["SOLID", "LSP", "inheritance"],
      },
      {
        question: "What is method hiding vs method overriding?",
        answer:
          "Overriding (virtual/override) uses runtime polymorphism — calling the method on a base reference dispatches to the derived implementation. Hiding (new keyword) is compile-time — the base reference calls the base method, the derived reference calls the derived method. Hiding breaks polymorphism and is almost always a design mistake unless you're intentionally changing semantics without touching the base class.",
        level: "advanced",
        tags: ["polymorphism", "virtual", "override", "new"],
      },
    ],
    proTips: [
      "Prefer sealed classes by default — opt into inheritance deliberately. This lets the runtime optimize method dispatch and signals design intent.",
      "Use record types for value-semantic objects (DTOs, domain values) — they give you immutability, equality, and deconstruction for free.",
      "Design interfaces around consumer needs, not implementor capabilities. This is the Interface Segregation Principle in practice.",
      "When you catch yourself writing instanceof/type-checking chains, that's a signal you need polymorphism — move behavior into the type hierarchy.",
    ],
    relatedTopics: ["dependency-injection", "design-patterns", "solid-principles"],
  },
  {
    id: "dependency-injection",
    slug: "dependency-injection",
    title: "Dependency Injection",
    subtitle: "The backbone of modern .NET application architecture",
    category: "architecture",
    difficulty: "intermediate",
    icon: "GitBranch",
    color: "from-purple-500 to-pink-500",
    glowColor: "rgba(139, 92, 246, 0.4)",
    tags: ["DI", "IoC", "ASP.NET Core", "Lifetime", "Service Container"],
    estimatedReadTime: 15,
    definition:
      "Dependency Injection (DI) is a design pattern where a class receives its dependencies from external sources rather than creating them itself. ASP.NET Core has a built-in DI container that manages object creation and lifetime, enabling loose coupling, testability, and maintainability.",
    deepExplanation: `The ASP.NET Core DI container is an Inversion of Control (IoC) container — instead of your code controlling object creation, the framework does. You register services in Program.cs, and the container resolves them automatically when needed.

**Service Lifetimes — the most critical concept:**

- **Singleton**: One instance for the entire application lifetime. Shared across all requests. Perfect for stateless services (configuration, caching, HTTP clients). Danger: if a Singleton holds mutable state accessed by concurrent requests, you'll get race conditions.

- **Scoped**: One instance per HTTP request (or scope). This is the sweet spot for most application services — EF Core's DbContext is scoped because each request should have its own transaction boundary.

- **Transient**: A new instance every time it's requested. Use for lightweight, stateless services. Danger: expensive objects created too frequently hurt performance.

**The Captive Dependency problem** is a critical interview topic: if you inject a Scoped service into a Singleton, the Scoped service becomes effectively Singleton (captured by the longer-lived Singleton). ASP.NET Core detects this in development mode and throws an InvalidOperationException.

**Constructor injection vs. other patterns:**
Constructor injection (the default) makes dependencies explicit and testable. Property injection exists but hides dependencies. Method injection (passing services as parameters) works for optional dependencies.

**When to use IServiceCollection vs. Autofac/Scrutor:**
The built-in container covers 90% of use cases. Third-party containers add features like convention-based registration (Scrutor's Scan()), AOP-style decorators, and named registrations. Know when to reach for them.`,
    realWorldExample: {
      scenario: "E-commerce order processing with multiple notification channels",
      explanation:
        "Your OrderService needs to send confirmation emails AND SMS messages. Rather than creating SmtpClient and TwilioClient inside OrderService, you inject IEmailService and ISmsService. In Program.cs, you register the real implementations. In tests, you inject mocks. When you add push notifications later, you just add a new implementation and update registration — OrderService never changes. This is the Open/Closed Principle enabled by DI.",
    },
    codeExamples: [
      {
        title: "Service Registration (Program.cs)",
        language: "csharp",
        description: "Registering services with correct lifetimes",
        code: `var builder = WebApplication.CreateBuilder(args);

// Singleton - one instance app-wide
builder.Services.AddSingleton<IConfiguration>(builder.Configuration);
builder.Services.AddSingleton<ICacheService, RedisCacheService>();

// Scoped - one per HTTP request  
builder.Services.AddScoped<IOrderService, OrderService>();
builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));

// Transient - new instance every time
builder.Services.AddTransient<IEmailService, SmtpEmailService>();
builder.Services.AddTransient<IValidator<CreateOrderRequest>, OrderValidator>();

// Factory registration for complex creation logic
builder.Services.AddSingleton<IPaymentProcessorFactory>(sp =>
{
    var processors = new Dictionary<string, IPaymentProcessor>
    {
        ["stripe"] = new StripeProcessor(sp.GetRequiredService<IHttpClientFactory>()),
        ["paypal"] = new PayPalProcessor(sp.GetRequiredService<IConfiguration>()),
    };
    return new PaymentProcessorFactory(processors);
});

var app = builder.Build();`,
      },
      {
        title: "Constructor Injection Pattern",
        language: "csharp",
        description: "Clean service with injected dependencies",
        code: `public class OrderService : IOrderService
{
    private readonly IOrderRepository _repository;
    private readonly IEmailService _emailService;
    private readonly ICacheService _cache;
    private readonly ILogger<OrderService> _logger;

    // All dependencies explicit in constructor — easy to see what this class needs
    public OrderService(
        IOrderRepository repository,
        IEmailService emailService,
        ICacheService cache,
        ILogger<OrderService> logger)
    {
        _repository = repository;
        _emailService = emailService;
        _cache = cache;
        _logger = logger;
    }

    public async Task<Order> CreateOrderAsync(CreateOrderRequest request)
    {
        _logger.LogInformation("Creating order for customer {CustomerId}", request.CustomerId);

        var order = Order.Create(request.CustomerId, request.Items);
        await _repository.AddAsync(order);
        await _repository.SaveChangesAsync();

        // Fire-and-forget notification (don't await if non-critical)
        _ = _emailService.SendOrderConfirmationAsync(order);
        
        // Cache the new order
        await _cache.SetAsync($"order:{order.Id}", order, TimeSpan.FromMinutes(30));

        return order;
    }
}`,
      },
      {
        title: "Testing with DI (using mocks)",
        language: "csharp",
        description: "How DI makes unit testing clean",
        code: `public class OrderServiceTests
{
    private readonly Mock<IOrderRepository> _repoMock = new();
    private readonly Mock<IEmailService> _emailMock = new();
    private readonly Mock<ICacheService> _cacheMock = new();
    private readonly Mock<ILogger<OrderService>> _loggerMock = new();
    private readonly OrderService _sut;

    public OrderServiceTests()
    {
        _sut = new OrderService(
            _repoMock.Object,
            _emailMock.Object,
            _cacheMock.Object,
            _loggerMock.Object
        );
    }

    [Fact]
    public async Task CreateOrderAsync_ValidRequest_SavesAndNotifies()
    {
        var request = new CreateOrderRequest(customerId: Guid.NewGuid(), items: []);
        _repoMock.Setup(r => r.SaveChangesAsync()).ReturnsAsync(1);

        var result = await _sut.CreateOrderAsync(request);

        _repoMock.Verify(r => r.AddAsync(It.IsAny<Order>()), Times.Once);
        _emailMock.Verify(e => e.SendOrderConfirmationAsync(It.IsAny<Order>()), Times.Once);
        Assert.NotNull(result);
    }
}`,
      },
    ],
    commonMistakes: [
      "Injecting the DI container (IServiceProvider) directly into services — this is the Service Locator anti-pattern. It hides dependencies and makes testing harder.",
      "Using Singleton for DbContext — this causes thread-safety issues since DbContext is not thread-safe. Always use Scoped.",
      "Creating HttpClient instances directly (new HttpClient()) in services — causes socket exhaustion. Use IHttpClientFactory.",
      "Captive dependency: injecting a Scoped service into a Singleton. Enable development-mode scope validation to catch this.",
      "Resolving services in constructors from IServiceProvider — delays errors to runtime. Use constructor injection so missing registrations fail fast at startup.",
    ],
    interviewQuestions: [
      {
        question: "What is the difference between AddScoped, AddSingleton, and AddTransient?",
        answer:
          "Singleton: one instance for app lifetime, shared across all requests — use for stateless infrastructure services. Scoped: one instance per HTTP request scope — ideal for services that need request-level consistency (DbContext, Unit of Work). Transient: new instance per injection — use for lightweight, stateless services. The rule: use the shortest lifetime that satisfies your requirements.",
        level: "intermediate",
        tags: ["lifetime", "scoped", "singleton", "transient"],
      },
      {
        question: "What is the captive dependency problem and how do you avoid it?",
        answer:
          "A captive dependency occurs when a longer-lived service holds a reference to a shorter-lived one — most commonly a Singleton capturing a Scoped service. The Scoped service becomes effectively Singleton (same instance reused across requests), breaking its contract. ASP.NET Core throws an exception for this in development. Solution: never inject Scoped into Singleton. If you need Scoped behavior in a Singleton, inject IServiceScopeFactory and create a scope explicitly.",
        level: "advanced",
        tags: ["captive dependency", "lifetime", "DI pitfalls"],
      },
      {
        question: "How would you register multiple implementations of the same interface?",
        answer:
          "Register all implementations with the same interface, then inject IEnumerable<IInterface> to get all of them (useful for strategy/chain-of-responsibility patterns). Alternatively, use a factory pattern: register a Func<string, IInterface> or a custom factory class that resolves the right implementation by key. Third-party containers like Autofac support named registrations natively.",
        level: "advanced",
        tags: ["multiple registrations", "strategy pattern", "factory"],
      },
    ],
    proTips: [
      "Use Options pattern (IOptions<T>) instead of injecting IConfiguration directly — it's typed, validatable, and supports hot-reload with IOptionsMonitor<T>.",
      "Register open generic services: services.AddScoped(typeof(IRepository<>), typeof(Repository<>)) — eliminates repetitive registration.",
      "Use Scrutor for convention-based scanning: builder.Services.Scan(scan => scan.FromAssemblyOf<IOrderService>().AddClasses().AsImplementedInterfaces().WithScopedLifetime())",
      "Validate DI registrations at startup in production: builder.Host.UseDefaultServiceProvider(options => options.ValidateOnBuild = true)",
    ],
    relatedTopics: ["middleware", "oop-concepts", "design-patterns"],
  },
  {
    id: "middleware",
    slug: "middleware",
    title: "Middleware",
    subtitle: "ASP.NET Core's request processing pipeline",
    category: "web-api",
    difficulty: "intermediate",
    icon: "Workflow",
    color: "from-cyan-500 to-teal-500",
    glowColor: "rgba(6, 182, 212, 0.4)",
    tags: ["ASP.NET Core", "Pipeline", "HTTP", "Request", "Response"],
    estimatedReadTime: 10,
    definition:
      "Middleware is software assembled into an application pipeline to handle HTTP requests and responses. Each component can process the request, pass it to the next component, and process the response on the way back. The order of middleware registration matters — it determines the pipeline flow.",
    deepExplanation: `ASP.NET Core's middleware pipeline is a chain-of-responsibility pattern. Each middleware gets a reference to the next delegate (RequestDelegate) and decides whether to call it.

**The pipeline is bidirectional:** code before await next(context) runs on the way in (request). Code after runs on the way out (response). This is powerful — you can measure execution time, catch exceptions globally, or modify the response after it's been generated.

**Built-in middleware order matters critically:**
\`\`\`
ExceptionHandler → HSTS → HTTPS Redirection → Static Files → Routing → CORS → Authentication → Authorization → Endpoint
\`\`\`
Authentication must come before Authorization. Routing before endpoint execution. Getting this wrong causes subtle security bugs (authorization checked before identity is established).

**Three ways to write middleware:**

1. **Convention-based**: class with Invoke/InvokeAsync method and RequestDelegate in constructor
2. **IMiddleware interface**: cleaner, supports DI with scoped services
3. **Inline**: app.Use((context, next) => ...) for simple cases

**IMiddleware vs convention-based**: IMiddleware is the modern approach because it's activated per-request from the DI container, meaning you can inject Scoped services safely. Convention-based middleware is a Singleton by default — injecting Scoped services causes captive dependency issues.

**Short-circuiting the pipeline**: middleware can skip calling next() to stop processing — this is how authentication middleware rejects unauthorized requests without reaching your controllers.`,
    realWorldExample: {
      scenario: "API gateway middleware for a multi-tenant SaaS application",
      explanation:
        "Your middleware reads the X-Tenant-ID header, loads the tenant configuration from cache (or DB), validates the API key, and sets tenant context on the request. All downstream code (controllers, services) can access ITenantContext without knowing how it was resolved. This middleware runs on every request — proper caching (singleton ICacheService) is critical for performance.",
    },
    codeExamples: [
      {
        title: "Custom Middleware with IMiddleware (Modern Approach)",
        language: "csharp",
        description: "Request timing middleware using the IMiddleware interface",
        code: `public class RequestTimingMiddleware : IMiddleware
{
    private readonly ILogger<RequestTimingMiddleware> _logger;

    public RequestTimingMiddleware(ILogger<RequestTimingMiddleware> logger)
        => _logger = logger;

    public async Task InvokeAsync(HttpContext context, RequestDelegate next)
    {
        var stopwatch = Stopwatch.StartNew();
        var path = context.Request.Path;
        var method = context.Request.Method;

        try
        {
            await next(context); // Call the next middleware
        }
        finally
        {
            stopwatch.Stop();
            var statusCode = context.Response.StatusCode;
            var elapsed = stopwatch.ElapsedMilliseconds;

            // Log slow requests as warnings
            var level = elapsed > 500 ? LogLevel.Warning : LogLevel.Information;
            _logger.Log(level, 
                "{Method} {Path} → {StatusCode} in {ElapsedMs}ms",
                method, path, statusCode, elapsed);
        }
    }
}

// Registration in Program.cs
builder.Services.AddTransient<RequestTimingMiddleware>(); // Must register for IMiddleware
app.UseMiddleware<RequestTimingMiddleware>();`,
      },
      {
        title: "Tenant Resolution Middleware",
        language: "csharp",
        description: "Multi-tenant request context setup",
        code: `public class TenantResolutionMiddleware : IMiddleware
{
    private readonly ITenantRepository _tenantRepo;
    private readonly ICacheService _cache;

    public TenantResolutionMiddleware(ITenantRepository tenantRepo, ICacheService cache)
    {
        _tenantRepo = tenantRepo;
        _cache = cache;
    }

    public async Task InvokeAsync(HttpContext context, RequestDelegate next)
    {
        // Skip for health checks
        if (context.Request.Path.StartsWithSegments("/health"))
        {
            await next(context);
            return;
        }

        if (!context.Request.Headers.TryGetValue("X-Tenant-ID", out var tenantId))
        {
            context.Response.StatusCode = StatusCodes.Status400BadRequest;
            await context.Response.WriteAsJsonAsync(new { error = "X-Tenant-ID header required" });
            return; // Short-circuit - don't call next()
        }

        var cacheKey = $"tenant:{tenantId}";
        var tenant = await _cache.GetOrSetAsync(cacheKey,
            () => _tenantRepo.GetByIdAsync(tenantId!),
            TimeSpan.FromMinutes(5));

        if (tenant is null)
        {
            context.Response.StatusCode = StatusCodes.Status404NotFound;
            await context.Response.WriteAsJsonAsync(new { error = "Tenant not found" });
            return;
        }

        // Set tenant in HttpContext for downstream use
        context.Items["Tenant"] = tenant;
        context.Items["TenantId"] = tenant.Id;

        await next(context);
    }
}`,
      },
    ],
    commonMistakes: [
      "Wrong middleware order — placing Authorization before Authentication means the identity isn't established when authorization runs.",
      "Using convention-based middleware (constructor injection) with Scoped services — creates captive dependency. Use IMiddleware instead.",
      "Not calling await next(context) when you should — accidentally short-circuiting the pipeline and returning 200 with an empty body.",
      "Modifying response headers after calling next() — the response may already be flushed to the client.",
      "Expensive operations in middleware without caching — middleware runs on EVERY request, so O(n) per-request operations compound quickly.",
    ],
    interviewQuestions: [
      {
        question: "What's the difference between Use, Run, and Map in middleware?",
        answer:
          "app.Use() adds middleware that can call the next component. app.Run() is a terminal middleware — it never calls next. app.Map() branches the pipeline based on the request path. MapWhen() branches based on any predicate. Use Use() for cross-cutting concerns, Run() for terminal endpoints, Map() to route to sub-pipelines.",
        level: "intermediate",
        tags: ["Use", "Run", "Map", "pipeline"],
      },
      {
        question: "How does middleware differ from action filters?",
        answer:
          "Middleware operates at the HTTP pipeline level and runs for ALL requests (including static files, health checks). Filters operate within the MVC/minimal API layer and only run after routing selects an endpoint. Middleware is more powerful but less context-aware (no knowledge of controllers/actions). Filters have access to ActionContext, ModelState, and action arguments. Use middleware for cross-cutting HTTP concerns; use filters for MVC-specific logic.",
        level: "advanced",
        tags: ["middleware", "filters", "MVC"],
      },
    ],
    proTips: [
      "Use app.UseWhen() for conditional middleware without permanently branching the pipeline — unlike Map(), the request rejoins the main pipeline after the conditional branch.",
      "Middleware is a great place to add correlation IDs: generate or propagate X-Correlation-ID headers, add to ILogger scope — all logs for a request become traceable.",
      "For exception handling middleware, always catch Exception but log and rethrow OperationCanceledException — it's normal behavior when clients disconnect.",
    ],
    relatedTopics: ["dependency-injection", "web-api", "jwt-authentication"],
  },
  {
    id: "entity-framework",
    slug: "entity-framework",
    title: "Entity Framework Core",
    subtitle: "Modern ORM for .NET — from queries to migrations",
    category: "data-access",
    difficulty: "advanced",
    icon: "Database",
    color: "from-green-500 to-emerald-500",
    glowColor: "rgba(16, 185, 129, 0.4)",
    tags: ["EF Core", "ORM", "LINQ", "Migrations", "DbContext", "Performance"],
    estimatedReadTime: 18,
    definition:
      "Entity Framework Core is Microsoft's modern, cross-platform ORM for .NET. It maps C# classes (entities) to database tables, handles SQL generation, schema migrations, and change tracking. EF Core supports multiple providers: SQL Server, PostgreSQL, SQLite, MySQL, Cosmos DB, and more.",
    deepExplanation: `EF Core sits between your application code and the database, handling the translation between object graphs and relational data. Understanding how it works under the hood separates developers who use EF Core from those who master it.

**DbContext is the unit of work** — it tracks changes to all entities you've loaded in a single scope. When you call SaveChangesAsync(), it inspects the change tracker and generates the minimum SQL needed to persist differences. The change tracker states: Added, Modified, Deleted, Unchanged, Detached.

**Tracking vs No-Tracking queries:**
By default, EF tracks all entities it loads (enabling change detection). For read-only scenarios, AsNoTracking() provides a significant performance boost — skip the overhead of the identity map and change tracker. AsNoTrackingWithIdentityResolution() is the middle ground: no change tracking, but still deduplicates entities.

**The N+1 problem** is the most common EF Core performance killer. If you load 100 orders and then access order.Customer for each one without Include(), EF fires 100 separate SQL queries. Fix with eager loading (Include/ThenInclude), or explicit loading when needed.

**Query translation**: LINQ queries are translated to SQL. Some LINQ operations have no SQL equivalent and cause client-side evaluation (EF logs a warning) — avoid pulling large datasets to memory to filter them in C#.

**Compiled queries** (EF.CompileAsyncQuery) pre-compile the expression tree to SQL, saving 10-30% on hot paths by skipping repeated translation overhead.

**Database concurrency**: use row versioning (Timestamp/concurrency tokens) to detect conflicting updates. Handle DbUpdateConcurrencyException in your save logic.`,
    realWorldExample: {
      scenario: "High-traffic e-commerce product catalog with complex filtering",
      explanation:
        "Your ProductService needs to handle 10,000 concurrent users searching products. Using AsNoTracking() for all read queries reduces memory by 40%. Projection (Select into a DTO) avoids loading large blob columns. Compiled queries on the hot search path reduce CPU. For write operations (inventory updates), you use transactions with optimistic concurrency tokens to prevent overselling.",
    },
    codeExamples: [
      {
        title: "DbContext Configuration",
        language: "csharp",
        description: "Production-ready DbContext with proper configuration",
        code: `public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Product> Products => Set<Product>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<Customer> Customers => Set<Customer>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Apply all IEntityTypeConfiguration<T> from this assembly
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
        
        // Global query filters (soft delete pattern)
        modelBuilder.Entity<Product>().HasQueryFilter(p => !p.IsDeleted);
    }

    // Audit fields automatically set on save
    public override async Task<int> SaveChangesAsync(CancellationToken ct = default)
    {
        foreach (var entry in ChangeTracker.Entries<IAuditableEntity>())
        {
            if (entry.State == EntityState.Added)
                entry.Entity.CreatedAt = DateTime.UtcNow;
            if (entry.State is EntityState.Added or EntityState.Modified)
                entry.Entity.UpdatedAt = DateTime.UtcNow;
        }
        return await base.SaveChangesAsync(ct);
    }
}

// Separate configuration class (IEntityTypeConfiguration)
public class ProductConfiguration : IEntityTypeConfiguration<Product>
{
    public void Configure(EntityTypeBuilder<Product> builder)
    {
        builder.HasKey(p => p.Id);
        builder.Property(p => p.Name).HasMaxLength(200).IsRequired();
        builder.Property(p => p.Price).HasColumnType("decimal(18,2)");
        builder.Property(p => p.RowVersion).IsRowVersion(); // Concurrency token
        builder.HasIndex(p => p.Sku).IsUnique();
    }
}`,
      },
      {
        title: "Performance-Optimized Queries",
        language: "csharp",
        description: "N+1 prevention, projections, and compiled queries",
        code: `public class ProductRepository : IProductRepository
{
    private readonly AppDbContext _context;

    // Compiled query for hot path — pre-translates LINQ to SQL once
    private static readonly Func<AppDbContext, string, Task<ProductDto?>> GetBySkuQuery =
        EF.CompileAsyncQuery((AppDbContext ctx, string sku) =>
            ctx.Products
               .AsNoTracking()
               .Where(p => p.Sku == sku)
               .Select(p => new ProductDto(p.Id, p.Name, p.Price, p.Stock))
               .FirstOrDefault());

    public Task<ProductDto?> GetBySkuAsync(string sku) 
        => GetBySkuQuery(_context, sku);

    // Efficient paged query with projection (no N+1, no excess columns)
    public async Task<PagedResult<ProductListDto>> SearchAsync(ProductSearchRequest req)
    {
        var query = _context.Products
            .AsNoTracking()
            .Where(p => EF.Functions.Like(p.Name, $"%{req.Query}%"))
            .OrderBy(p => p.Name);

        var total = await query.CountAsync();
        
        var items = await query
            .Skip((req.Page - 1) * req.PageSize)
            .Take(req.PageSize)
            .Select(p => new ProductListDto(p.Id, p.Name, p.Price, p.Category.Name))
            .ToListAsync();

        return new PagedResult<ProductListDto>(items, total, req.Page, req.PageSize);
    }

    // Eager loading to prevent N+1
    public async Task<Order?> GetOrderWithDetailsAsync(Guid orderId)
    {
        return await _context.Orders
            .Include(o => o.Customer)
            .Include(o => o.Items)
                .ThenInclude(i => i.Product)
            .AsNoTracking()
            .FirstOrDefaultAsync(o => o.Id == orderId);
    }

    // Explicit transaction for multi-step operations
    public async Task TransferStockAsync(Guid fromId, Guid toId, int quantity)
    {
        await using var transaction = await _context.Database.BeginTransactionAsync();
        try
        {
            var source = await _context.Products.FindAsync(fromId)
                ?? throw new NotFoundException($"Product {fromId} not found");
            var dest = await _context.Products.FindAsync(toId)
                ?? throw new NotFoundException($"Product {toId} not found");

            if (source.Stock < quantity)
                throw new InsufficientStockException(fromId, quantity, source.Stock);

            source.Stock -= quantity;
            dest.Stock += quantity;

            await _context.SaveChangesAsync();
            await transaction.CommitAsync();
        }
        catch
        {
            await transaction.RollbackAsync();
            throw;
        }
    }
}`,
      },
    ],
    commonMistakes: [
      "Calling SaveChangesAsync() inside loops — this issues a separate transaction per call. Batch all changes and call once at the end.",
      "Loading entire entities when you only need 2-3 columns — use Select() projections to fetch only what you need.",
      "Not using AsNoTracking() for read-only queries — the change tracker has real overhead at scale.",
      "Ignoring migration safety — always review generated migrations. EF might drop and recreate a column instead of renaming it, causing data loss.",
      "DbContext in Singleton scope — DbContext is not thread-safe and not designed for long lifetimes. Always Scoped.",
    ],
    interviewQuestions: [
      {
        question: "How do you handle the N+1 query problem in EF Core?",
        answer:
          "The N+1 problem occurs when loading a collection then accessing a navigation property in a loop, causing one query per row. Solutions: (1) Eager loading with Include/ThenInclude to load related data in one query. (2) Explicit loading with Entry().Collection().LoadAsync() when you know you'll need it sometimes. (3) Projection with Select() to shape the query. Enable EF Core's sensitive logging in development — it will warn about potential N+1 patterns.",
        level: "intermediate",
        tags: ["N+1", "Include", "performance"],
      },
      {
        question: "What is the difference between optimistic and pessimistic concurrency in EF Core?",
        answer:
          "Pessimistic: use database locks (SELECT FOR UPDATE) to prevent concurrent modifications — EF doesn't natively support this, requires raw SQL or explicit transactions. Optimistic: each entity has a concurrency token (RowVersion byte[] or ConcurrencyCheck attribute). When you save, EF adds WHERE rowversion = @original to the UPDATE — if another user changed it, 0 rows affected, DbUpdateConcurrencyException is thrown. You catch it and resolve conflicts (last-write-wins, merge, or reject). Optimistic is preferred in web apps with short-lived requests.",
        level: "advanced",
        tags: ["concurrency", "rowversion", "optimistic"],
      },
    ],
    proTips: [
      "Use Split Queries (AsSplitQuery()) for queries that load multiple collections — it avoids the Cartesian explosion problem where large collections create massive result sets.",
      "Enable connection resiliency for SQL Server: options.EnableRetryOnFailure(3) — handles transient failures in cloud environments automatically.",
      "Use Interceptors (IDbCommandInterceptor, ISaveChangesInterceptor) for cross-cutting concerns like query logging, soft deletes, and audit trails without polluting your repository.",
      "Raw SQL when LINQ can't express it efficiently: FromSqlRaw() for queries, ExecuteSqlRawAsync() for DML — but always parameterize to prevent SQL injection.",
    ],
    relatedTopics: ["linq", "async-await", "performance-optimization"],
  },
  {
    id: "linq",
    slug: "linq",
    title: "LINQ",
    subtitle: "Language Integrated Query — the heart of .NET data processing",
    category: "fundamentals",
    difficulty: "intermediate",
    icon: "Filter",
    color: "from-yellow-500 to-orange-500",
    glowColor: "rgba(245, 158, 11, 0.4)",
    tags: ["LINQ", "IEnumerable", "IQueryable", "Deferred Execution", "Lambda"],
    estimatedReadTime: 14,
    definition:
      "LINQ (Language Integrated Query) is a set of C# language features and .NET APIs that allow querying data sources using a unified, type-safe syntax. It works on any IEnumerable<T> (in-memory), IQueryable<T> (database/remote), and more through provider patterns.",
    deepExplanation: `LINQ is deceptively deep. On the surface, it's just a nice way to filter lists. In reality, it's a full expression tree system that translates C# code to SQL, JSON queries, OData, and more.

**IEnumerable<T> vs IQueryable<T>** is the most important LINQ distinction for interviews:

- IEnumerable executes queries in-memory (LINQ to Objects). Everything gets pulled into memory, then filtered/sorted in C#.
- IQueryable builds an expression tree and translates to the target query language (SQL for EF Core). Operations are pushed to the database.

**Deferred (lazy) execution** means LINQ queries don't run until you enumerate them (ToList(), foreach, First(), Count()). Calling Where/Select/OrderBy builds a query pipeline — calling ToList() fires it. This enables composable queries but causes confusion when you modify the source after building the query.

**The yield state machine**: IEnumerable<T> methods that use yield return create a state machine (iterator). Each element is produced on-demand. This is memory-efficient for large sequences but can be slow if you enumerate multiple times (each enumeration re-runs the generator).

**Method syntax vs query syntax**: Both compile to identical IL. Method syntax (fluent) is more powerful and composable. Query syntax reads more like SQL but can't express all operations (GroupJoin, SelectMany with complex joins). Know both, prefer method syntax.

**Performance traps**: 
- Count() on a lazy sequence fully enumerates it. Use Any() to check emptiness.
- Multiple enumeration: IEnumerable<T> parameters get enumerated multiple times. Materialize with ToList() before passing.
- LINQ on IQueryable: calling .ToList() in the middle of a chain forces in-memory execution for the remainder.`,
    realWorldExample: {
      scenario: "Analytics service aggregating sales data",
      explanation:
        "You receive a large dataset of sales transactions. Using LINQ, you group by month and product category, calculate totals, find top performers, and shape the result into a DTO — all without writing a loop. The query is composable: add filters based on user role, date range, or region by chaining Where() calls. When the data source is EF Core (IQueryable), the entire query executes as a single optimized SQL statement.",
    },
    codeExamples: [
      {
        title: "IEnumerable vs IQueryable — Critical Difference",
        language: "csharp",
        description: "Understanding where the query executes",
        code: `// IQueryable - filtering happens IN THE DATABASE (good)
var expensiveProductsFromDb = dbContext.Products
    .Where(p => p.Price > 100)        // Translated to SQL WHERE
    .OrderBy(p => p.Name)             // Translated to SQL ORDER BY
    .Select(p => new { p.Id, p.Name }) // Translated to SQL SELECT
    .ToListAsync();                    // Executes the SQL query

// IEnumerable - ALL products loaded to memory, THEN filtered (bad at scale)
IEnumerable<Product> allProducts = dbContext.Products.AsEnumerable(); // Forces full table scan
var filtered = allProducts.Where(p => p.Price > 100); // In-memory filter

// The trap: calling AsEnumerable() or ToList() mid-chain
var wrong = dbContext.Products
    .ToList()                           // 100,000 products loaded to memory
    .Where(p => p.Price > 100);        // Filtered in C# — very slow

// Deferred execution demo
var query = numbers.Where(n => { Console.WriteLine($"Checking {n}"); return n > 5; });
// Nothing printed yet — query not executed
var result = query.ToList(); // NOW it executes, prints each check`,
      },
      {
        title: "Advanced LINQ Patterns",
        language: "csharp",
        description: "GroupBy, SelectMany, and aggregations",
        code: `// Complex aggregation — group sales by month and category
var salesReport = await dbContext.Orders
    .AsNoTracking()
    .Where(o => o.CreatedAt >= DateTime.UtcNow.AddYears(-1))
    .SelectMany(o => o.Items) // Flatten order items
    .GroupBy(i => new 
    { 
        Month = i.Order.CreatedAt.Month,
        Year = i.Order.CreatedAt.Year,
        Category = i.Product.Category.Name
    })
    .Select(g => new SalesSummary
    {
        Period = $"{g.Key.Year}-{g.Key.Month:D2}",
        Category = g.Key.Category,
        TotalRevenue = g.Sum(i => i.Quantity * i.UnitPrice),
        OrderCount = g.Select(i => i.OrderId).Distinct().Count(),
        AverageOrderValue = g.Average(i => i.Quantity * i.UnitPrice),
        TopProduct = g.GroupBy(i => i.Product.Name)
                      .OrderByDescending(pg => pg.Sum(i => i.Quantity))
                      .First().Key
    })
    .OrderBy(s => s.Period)
    .ThenBy(s => s.Category)
    .ToListAsync();

// Partition data using Chunk (C# 10+)
var batchedIds = orderIds.Chunk(100)
    .Select(batch => ProcessBatchAsync(batch));
await Task.WhenAll(batchedIds);

// Left outer join pattern in LINQ
var ordersWithOptionalDiscount = 
    from o in orders
    join d in discounts on o.CustomerId equals d.CustomerId into discountGroup
    from discount in discountGroup.DefaultIfEmpty()
    select new { Order = o, DiscountAmount = discount?.Amount ?? 0 };`,
      },
    ],
    commonMistakes: [
      "Calling .Count() > 0 to check if a sequence has elements — use .Any() instead. Count() fully enumerates the sequence.",
      "Multiple enumeration of IEnumerable — each foreach or LINQ operation re-enumerates. Materialize to List<T> if you'll use it multiple times.",
      "Forgetting that LINQ-to-Objects is case-sensitive by default but SQL (via EF) may not be — explicit StringComparison is needed for correct cross-provider behavior.",
      "Using First() without OrderBy in EF Core — the 'first' row in a relational DB without ORDER BY is non-deterministic.",
      "Building where clause with string interpolation in IQueryable — always use parameterized expressions to prevent SQL injection.",
    ],
    interviewQuestions: [
      {
        question: "What is deferred execution in LINQ and when does it cause problems?",
        answer:
          "Deferred execution means a LINQ query is not executed when defined but when enumerated. Causes problems: (1) Modifying the source collection after defining the query but before enumerating — the query sees the modified collection. (2) Multiple enumeration — each ToList/foreach re-executes the query, which is expensive for DB queries or complex generators. (3) Disposing of the DbContext before enumerating an IQueryable. Fix: materialize with ToList() when you need stable, single-execution semantics.",
        level: "intermediate",
        tags: ["deferred execution", "IEnumerable", "lazy evaluation"],
      },
      {
        question: "How does LINQ expression tree translation work?",
        answer:
          "When you write LINQ on IQueryable<T>, C# compiles the lambda into an Expression<Func<T, bool>> — a data structure representing the code as an object graph, not compiled IL. The IQueryable provider (EF Core's SQL provider, for example) walks this expression tree and translates it to the target language (SQL). This is why EF Core can convert p => p.Name.ToLower() to LOWER(Name) in SQL — it reads the method call nodes in the expression tree and maps them to SQL functions.",
        level: "expert",
        tags: ["expression tree", "IQueryable", "provider"],
      },
    ],
    proTips: [
      "Use AsParallel() (PLINQ) for CPU-bound in-memory operations on large collections — but profile first. Thread-pool overhead can make it slower for small datasets.",
      "Prefer enumerable.TryGetNonEnumeratedCount(out int count) (C# 10+) over .Count() — it's O(1) for ICollection<T> and avoids full enumeration.",
      "When writing custom LINQ extension methods, return IEnumerable<T> with yield return for composability and deferred execution.",
    ],
    relatedTopics: ["entity-framework", "async-await", "performance-optimization"],
  },
  {
    id: "async-await",
    slug: "async-await",
    title: "Async / Await",
    subtitle: "Mastering asynchronous programming in .NET",
    category: "async",
    difficulty: "advanced",
    icon: "Zap",
    color: "from-amber-500 to-yellow-400",
    glowColor: "rgba(245, 158, 11, 0.4)",
    tags: ["async", "await", "Task", "ValueTask", "CancellationToken", "Thread"],
    estimatedReadTime: 16,
    definition:
      "Async/await is C#'s syntactic sugar for asynchronous programming based on the Task-based Asynchronous Pattern (TAP). It allows writing non-blocking I/O code that reads like synchronous code, enabling high-throughput applications without blocking thread-pool threads.",
    deepExplanation: `Async/await is perhaps the most misunderstood feature in C#. The compiler transforms async methods into state machines — understanding this transformation explains all the seemingly weird behavior.

**What async/await is NOT about:**
- It's NOT about threading. async/await doesn't create new threads.
- It's NOT about parallelism (that's Task.WhenAll, Parallel.ForEach).
- It IS about freeing threads during I/O waits.

**The state machine**: When you mark a method async, the compiler generates a struct implementing IAsyncStateMachine. Each await point becomes a state transition. The method suspends (releases its thread) when awaiting an incomplete task, and resumes (on a thread-pool thread or the original context) when the task completes.

**SynchronizationContext matters**: In ASP.NET Core, there's no SynchronizationContext by default (unlike WPF/WinForms), so after await, code resumes on any thread-pool thread. In WPF, by default continuations return to the UI thread — which is why ConfigureAwait(false) is important in library code.

**ValueTask vs Task**: Task is a class (heap allocation). ValueTask is a struct that can represent a synchronously-completed result without allocation. Use ValueTask when the result is frequently available synchronously (e.g., cached values, completed I/O). Misuse: don't await ValueTask multiple times or store it — it's a single-use structure.

**ConfigureAwait(false)**: In library code, always use it. It tells the runtime: don't capture the synchronization context. Without it in a library used from a WinForms app, every await tries to resume on the UI thread, causing deadlocks.

**CancellationToken**: First-class citizen. Pass it through EVERY async method in your call chain. Don't swallow OperationCanceledException — let it propagate. Use linked token sources to combine cancellation signals (timeout + user cancellation).`,
    realWorldExample: {
      scenario: "High-throughput order processing API",
      explanation:
        "With async/await, a single ASP.NET Core process can handle thousands of concurrent requests on a small thread pool. When a request awaits a DB query or HTTP call, the thread returns to the pool to handle other requests. Without async, 1000 concurrent requests would need 1000 threads (high memory, context-switch overhead). With async, 50 threads handle 1000 requests because most are waiting for I/O at any given moment.",
    },
    codeExamples: [
      {
        title: "Correct Async Patterns",
        language: "csharp",
        description: "Parallel execution, cancellation, and ValueTask",
        code: `public class OrderProcessingService
{
    private readonly IOrderRepository _repo;
    private readonly IInventoryService _inventory;
    private readonly IPaymentService _payment;

    // Pattern 1: Parallel independent tasks (DON'T await sequentially if independent)
    public async Task<OrderSummary> GetOrderSummaryAsync(Guid orderId, CancellationToken ct)
    {
        // BAD: sequential — total time = T(order) + T(inventory) + T(customer)
        // var order = await _repo.GetAsync(orderId, ct);
        // var inventory = await _inventory.GetStatusAsync(orderId, ct);
        // var customer = await _customerRepo.GetAsync(order.CustomerId, ct);

        // GOOD: parallel — total time = max(T(order), T(inventory))
        var orderTask = _repo.GetAsync(orderId, ct);
        var inventoryTask = _inventory.GetStatusAsync(orderId, ct);
        
        await Task.WhenAll(orderTask, inventoryTask);
        
        // Both completed — access results safely
        var order = await orderTask;  
        var inventory = await inventoryTask;
        
        return new OrderSummary(order, inventory);
    }

    // Pattern 2: Timeout + cancellation combination
    public async Task<PaymentResult> ProcessWithTimeoutAsync(
        PaymentRequest request, 
        CancellationToken userCancellationToken)
    {
        using var timeoutCts = new CancellationTokenSource(TimeSpan.FromSeconds(30));
        using var linkedCts = CancellationTokenSource.CreateLinkedTokenSource(
            userCancellationToken, timeoutCts.Token);

        try
        {
            return await _payment.ProcessAsync(request, linkedCts.Token);
        }
        catch (OperationCanceledException) when (timeoutCts.IsCancellationRequested)
        {
            throw new PaymentTimeoutException("Payment processing timed out after 30 seconds.");
        }
        // Let user cancellation (OperationCanceledException from user's token) bubble up naturally
    }

    // Pattern 3: ValueTask for cached hot path
    private readonly Dictionary<string, ProductDto> _cache = new();

    public ValueTask<ProductDto?> GetProductAsync(string sku)
    {
        // Synchronous fast path — no allocation
        if (_cache.TryGetValue(sku, out var cached))
            return ValueTask.FromResult<ProductDto?>(cached);

        // Async slow path — goes to DB
        return new ValueTask<ProductDto?>(FetchFromDatabaseAsync(sku));
    }

    private async Task<ProductDto?> FetchFromDatabaseAsync(string sku) { /* DB call */ return null; }
}`,
      },
      {
        title: "Common Async Anti-Patterns (What NOT to Do)",
        language: "csharp",
        description: "Deadlocks, fire-and-forget pitfalls, and thread blocking",
        code: `// ANTI-PATTERN 1: Sync-over-async (causes deadlocks in WinForms/WPF)
public Product GetProduct_WRONG(Guid id)
{
    return _repo.GetAsync(id).Result; // Can deadlock! Use async all the way down
    // Also wrong: .GetAwaiter().GetResult() — same problem
}

// ANTI-PATTERN 2: async void (fire-and-forget without error handling)
public async void SendEmail_WRONG() // Exceptions here crash the process silently
{
    await _emailService.SendAsync(...); // If this throws, no one catches it
}

// CORRECT: Use Task-returning methods, handle fire-and-forget explicitly
public void SendEmailFireAndForget()
{
    _ = Task.Run(async () =>
    {
        try { await _emailService.SendAsync(...); }
        catch (Exception ex) { _logger.LogError(ex, "Email send failed"); }
    });
}

// ANTI-PATTERN 3: Task.Run in ASP.NET Core for I/O operations (wastes threads)
public async Task<Product> GetProduct_WRONG2(Guid id)
{
    return await Task.Run(() => _repo.GetAsync(id).Result); // Extra thread for nothing
}

// ANTI-PATTERN 4: Capturing HttpContext in background threads
public async Task ProcessOrder_WRONG(HttpContext ctx)
{
    var userId = ctx.User.GetUserId();
    _ = Task.Run(async () =>
    {
        var request = ctx.Request; // WRONG: HttpContext is scoped to request, already disposed
        await DoBackgroundWork(userId); // Capture only what you need (userId), not the context
    });
}`,
      },
    ],
    commonMistakes: [
      "Blocking on async code with .Result or .Wait() — causes deadlocks in SynchronizationContext environments (WPF, ASP.NET legacy).",
      "async void methods for event handlers with no error handling — unhandled exceptions terminate the process.",
      "Not passing CancellationToken through the call chain — losing the ability to cancel long-running operations wastes resources.",
      "Awaiting tasks inside catch/finally incorrectly — in C# 6+, await in catch/finally is supported, but be careful with exception handling flow.",
      "Creating unnecessary Task.Run wrappers in ASP.NET Core — the I/O is already async. Task.Run just wastes a thread-pool thread.",
    ],
    interviewQuestions: [
      {
        question: "How does the C# compiler transform async/await methods?",
        answer:
          "The compiler transforms async methods into state machines implementing IAsyncStateMachine. The method is split at each await point into states. The MoveNext() method contains the actual logic, using a switch on the current state. Local variables become fields on the struct to survive suspension. When awaiting, if the awaitable isn't complete, the state machine hooks into its completion callback and returns. When the awaitable completes, it calls MoveNext() again to advance state. You can see this with a decompiler like ILSpy.",
        level: "expert",
        tags: ["state machine", "compiler", "IL"],
      },
      {
        question: "When would you use ValueTask over Task?",
        answer:
          "ValueTask when the result is often available synchronously (cache hits, already-completed I/O). It avoids Task's heap allocation in the synchronous fast path. Constraints: ValueTask is single-await only (don't await it twice or store it in a field awaited later), and should not be cached as a ValueTask (convert to Task with AsTask() if you need to share). Real example: IValueTaskSource for high-performance scenarios like Channels, Socket I/O in .NET runtime.",
        level: "advanced",
        tags: ["ValueTask", "Task", "performance", "allocation"],
      },
    ],
    proTips: [
      "Use IAsyncEnumerable<T> (C# 8+) with await foreach for streaming data — process one item at a time without buffering the entire result set in memory.",
      "Channel<T> from System.Threading.Channels is the modern, high-performance producer-consumer primitive — replace ConcurrentQueue + polling with a channel for better efficiency.",
      "Use Interlocked and volatile for lightweight synchronization before reaching for lock — lock has monitor overhead and introduces contention.",
    ],
    relatedTopics: ["performance-optimization", "linq", "middleware"],
  },
  {
    id: "web-api",
    slug: "web-api",
    title: "Web API",
    subtitle: "Building production-grade REST APIs with ASP.NET Core",
    category: "web-api",
    difficulty: "intermediate",
    icon: "Globe",
    color: "from-indigo-500 to-blue-600",
    glowColor: "rgba(99, 102, 241, 0.4)",
    tags: ["REST", "ASP.NET Core", "Controllers", "Minimal API", "Versioning", "OpenAPI"],
    estimatedReadTime: 15,
    definition:
      "ASP.NET Core Web API is a framework for building HTTP-based REST services. It supports both controller-based APIs (traditional) and Minimal APIs (lightweight). It includes model binding, validation, content negotiation, filters, versioning, and OpenAPI documentation out of the box.",
    deepExplanation: `Web API in ASP.NET Core has matured significantly. Modern APIs are expected to be RESTful, versioned, documented, resilient, and secure by default.

**Controllers vs Minimal APIs**: Controllers provide structure, action filters, and are familiar — good for large APIs. Minimal APIs (introduced in .NET 6) reduce boilerplate, are faster (no reflection overhead for model binding in some cases), and map well to endpoint groups. Both use the same middleware pipeline.

**Model binding and validation**: ASP.NET Core automatically binds request data from route, query string, headers, and body to action parameters. [ApiController] attribute enables automatic model validation — if ModelState.IsValid is false, a 400 is returned automatically. Data annotations + FluentValidation give you declarative validation.

**Problem Details (RFC 7807)**: The standard way to return error responses. Use Problem() and ValidationProblem() helper methods — they return application/problem+json with proper status codes, titles, and detail messages. Don't return your own error envelope format.

**API Versioning**: Never version a public API through the URL path alone (v1/v2 causes router complexity). Use query string, header, or content-type versioning via Microsoft.AspNetCore.Mvc.Versioning. Design APIs to be versionless where possible (Tolerant Reader pattern).

**Result pattern vs exceptions**: In modern APIs, use IActionResult return types with typed results (Results.Ok<T>, Results.NotFound(), Results.Problem()). Reserve exceptions for truly exceptional cases — not "record not found" (that's a valid business outcome).`,
    realWorldExample: {
      scenario: "Product catalog API for a mobile app with 500k daily users",
      explanation:
        "Your API needs versioning (app v1 and v2 are both in production), response caching for product lists (ETag support), rate limiting per API key, request tracing, and OpenAPI docs for your mobile team. You use Minimal APIs for high-traffic endpoints (product search) and controllers for complex admin endpoints with multiple action filters.",
    },
    codeExamples: [
      {
        title: "Modern Minimal API with Endpoint Groups",
        language: "csharp",
        description: "Clean, organized Minimal API with validation and OpenAPI",
        code: `// Program.cs
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddScoped<IOrderService, OrderService>();
builder.Services.AddValidatorsFromAssembly(typeof(Program).Assembly); // FluentValidation

var app = builder.Build();

// Map grouped endpoints
app.MapOrderEndpoints();
app.MapProductEndpoints();

app.Run();

// OrderEndpoints.cs - Extension method pattern for organization
public static class OrderEndpoints
{
    public static IEndpointRouteBuilder MapOrderEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/orders")
            .RequireAuthorization()
            .WithTags("Orders")
            .WithOpenApi();

        group.MapGet("/{id:guid}", GetOrderAsync)
            .Produces<OrderDto>(200)
            .Produces<ProblemDetails>(404)
            .WithName("GetOrder");

        group.MapPost("/", CreateOrderAsync)
            .Produces<OrderDto>(201)
            .Produces<ValidationProblemDetails>(400);

        group.MapDelete("/{id:guid}", CancelOrderAsync)
            .Produces(204)
            .Produces<ProblemDetails>(404);

        return app;
    }

    private static async Task<IResult> GetOrderAsync(
        Guid id,
        IOrderService orderService,
        CancellationToken ct)
    {
        var order = await orderService.GetByIdAsync(id, ct);
        return order is null
            ? Results.Problem(title: "Order not found", statusCode: 404, detail: $"Order {id} does not exist.")
            : Results.Ok(order);
    }

    private static async Task<IResult> CreateOrderAsync(
        CreateOrderRequest request,
        IValidator<CreateOrderRequest> validator,
        IOrderService orderService,
        CancellationToken ct)
    {
        var validation = await validator.ValidateAsync(request, ct);
        if (!validation.IsValid)
            return Results.ValidationProblem(validation.ToDictionary());

        var order = await orderService.CreateAsync(request, ct);
        return Results.CreatedAtRoute("GetOrder", new { id = order.Id }, order);
    }

    private static async Task<IResult> CancelOrderAsync(
        Guid id, 
        IOrderService orderService,
        CancellationToken ct)
    {
        var success = await orderService.CancelAsync(id, ct);
        return success ? Results.NoContent() : Results.Problem(statusCode: 404);
    }
}`,
      },
      {
        title: "Global Error Handling + Resilience",
        language: "csharp",
        description: "Production-ready exception handling and Problem Details",
        code: `// Global exception handler middleware (ASP.NET Core 8+)
app.UseExceptionHandler(exceptionHandlerApp =>
{
    exceptionHandlerApp.Run(async context =>
    {
        var exception = context.Features.Get<IExceptionHandlerFeature>()?.Error;
        var logger = context.RequestServices.GetRequiredService<ILogger<Program>>();
        
        logger.LogError(exception, "Unhandled exception on {Path}", context.Request.Path);

        var (status, title) = exception switch
        {
            NotFoundException => (404, "Resource Not Found"),
            ValidationException => (400, "Validation Failed"),
            UnauthorizedAccessException => (401, "Unauthorized"),
            _ => (500, "Internal Server Error")
        };

        await Results.Problem(
            title: title,
            statusCode: status,
            detail: exception?.Message
        ).ExecuteAsync(context);
    });
});

// Controller with Result Pattern
[ApiController]
[Route("api/v{version:apiVersion}/[controller]")]
[ApiVersion("1.0")]
public class ProductsController : ControllerBase
{
    private readonly IProductService _service;
    private readonly ILogger<ProductsController> _logger;

    public ProductsController(IProductService service, ILogger<ProductsController> logger)
    {
        _service = service;
        _logger = logger;
    }

    [HttpGet("{id:guid}")]
    [ProducesResponseType<ProductDto>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ProductDto>> GetAsync(Guid id, CancellationToken ct)
    {
        var product = await _service.GetByIdAsync(id, ct);
        return product is null ? NotFound() : Ok(product);
    }

    [HttpGet]
    [ResponseCache(Duration = 60, VaryByQueryKeys = ["q", "page", "pageSize"])]
    public async Task<ActionResult<PagedResult<ProductDto>>> SearchAsync(
        [FromQuery] string? q,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20,
        CancellationToken ct = default)
    {
        var result = await _service.SearchAsync(new SearchRequest(q, page, pageSize), ct);
        return Ok(result);
    }
}`,
      },
    ],
    commonMistakes: [
      "Returning 200 OK for all responses including errors — use correct HTTP semantics (404 for not found, 422 for unprocessable entity, 409 for conflicts).",
      "Exposing domain entities directly as API responses — always use DTOs. Domain changes shouldn't break API contracts.",
      "Not handling cancellation tokens — when clients disconnect, requests continue consuming resources unnecessarily.",
      "Inconsistent error response formats — adopt Problem Details (RFC 7807) as a standard across all errors.",
      "Forgetting to version your API — breaking changes in a public API should always be versioned.",
    ],
    interviewQuestions: [
      {
        question: "What are the differences between REST and RPC-style APIs?",
        answer:
          "REST is resource-centric — URLs identify resources, HTTP verbs describe operations (GET/POST/PUT/DELETE). RPC-style (like many legacy APIs) is action-centric: /api/getProduct, /api/createOrder. REST leverages HTTP caching, ETags, content negotiation. RPC is simpler to design but loses HTTP semantics. Modern alternatives: GraphQL (client-driven queries), gRPC (high-performance binary protocol), tRPC (TypeScript-first). Choose based on your consumers: REST for public APIs, gRPC for internal microservice communication.",
        level: "intermediate",
        tags: ["REST", "RPC", "HTTP", "API design"],
      },
      {
        question: "How do you implement idempotency in a REST API?",
        answer:
          "Idempotency means calling an operation multiple times has the same effect as calling it once. GET, PUT, DELETE are naturally idempotent. POST is not. For POST operations, support an Idempotency-Key header: clients send a unique key per logical operation. The server stores the key + response in a cache (Redis). On duplicate requests, return the cached response without reprocessing. Critical for payment APIs where clients retry on network failures.",
        level: "advanced",
        tags: ["idempotency", "REST", "reliability"],
      },
    ],
    proTips: [
      "Use Output Caching middleware (.NET 7+) instead of ResponseCache attribute — it's server-side, supports cache invalidation, and works with distributed caches.",
      "Rate limiting is built into ASP.NET Core 7+: AddRateLimiter() supports fixed window, sliding window, token bucket, and concurrency limiters without external libraries.",
      "Use TypedResults in Minimal APIs (TypedResults.Ok<T>() instead of Results.Ok()) — it participates in OpenAPI schema generation automatically.",
    ],
    relatedTopics: ["jwt-authentication", "middleware", "performance-optimization"],
  },
  {
    id: "jwt-authentication",
    slug: "jwt-authentication",
    title: "JWT Authentication",
    subtitle: "Securing .NET APIs with JSON Web Tokens",
    category: "security",
    difficulty: "advanced",
    icon: "Shield",
    color: "from-red-500 to-rose-600",
    glowColor: "rgba(239, 68, 68, 0.4)",
    tags: ["JWT", "Authentication", "Authorization", "OAuth2", "Security"],
    estimatedReadTime: 14,
    definition:
      "JWT (JSON Web Token) is a compact, self-contained token format for transmitting claims between parties. In .NET, JWTs are used as Bearer tokens for stateless API authentication. ASP.NET Core includes built-in JWT Bearer middleware for validation.",
    deepExplanation: `JWT authentication is one of the most commonly implemented and most commonly misconfigured security features. Getting it wrong has severe consequences.

**JWT Structure**: Three Base64url-encoded parts separated by dots:
1. Header: algorithm and token type (e.g., {"alg": "HS256", "typ": "JWT"})
2. Payload: claims (sub, iss, aud, exp, iat + custom claims)
3. Signature: HMACSHA256(base64(header) + "." + base64(payload), secret)

**Important**: The payload is NOT encrypted — it's Base64url encoded. Anyone can decode and read claims. Never put sensitive data (passwords, PII) in JWT claims.

**Signing algorithms**:
- HS256 (HMAC): Single shared secret for sign and verify. Both API and auth server must share the secret. Use for single-service scenarios.
- RS256 (RSA asymmetric): Private key signs, public key verifies. The auth server keeps the private key; APIs only need the public key. Preferred for microservices — no shared secret.
- ES256 (ECDSA): More efficient than RSA with equivalent security.

**Refresh token pattern**: Access tokens should be short-lived (15 minutes). Store a long-lived refresh token (in an HttpOnly cookie, NOT localStorage) to obtain new access tokens. When the access token expires, the client calls /auth/refresh with the refresh token. Invalidate refresh tokens on logout.

**Token revocation problem**: JWTs are stateless — once issued, they're valid until expiry. You can't easily revoke a JWT without server-side state. Solutions: short expiry + refresh tokens, token blacklist in Redis, or opaque token introspection.

**JWKS (JSON Web Key Sets)**: Instead of hardcoding public keys, expose them at a /.well-known/jwks.json endpoint. Consumers (other services) can fetch and cache keys, with automatic key rotation support.`,
    realWorldExample: {
      scenario: "Microservices platform with identity service and multiple resource APIs",
      explanation:
        "An identity service issues JWTs with RS256. Other services (Order API, Product API) validate the JWT locally using the public key fetched from the identity service's JWKS endpoint — no network call per request. Claims include user ID, roles, tenant ID, and permissions. Refresh tokens are stored in HttpOnly cookies and in Redis (for revocation on logout). Token rotation ensures one-time use of refresh tokens.",
    },
    codeExamples: [
      {
        title: "JWT Configuration and Validation",
        language: "csharp",
        description: "Production JWT setup with RS256 and proper validation",
        code: `// Program.cs - JWT Bearer configuration
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = builder.Configuration["Auth:Authority"]; // e.g., https://auth.yourapp.com
        options.Audience = builder.Configuration["Auth:Audience"];   // e.g., "orders-api"
        
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = builder.Configuration["Auth:Authority"],
            
            ValidateAudience = true,
            ValidAudience = builder.Configuration["Auth:Audience"],
            
            ValidateLifetime = true,
            ClockSkew = TimeSpan.FromSeconds(30), // Allow 30s clock drift
            
            ValidateIssuerSigningKey = true,
            // For RS256: fetches public key from authority's JWKS endpoint automatically
            // IssuerSigningKey is set by the Authority + JWKS discovery
        };

        // For HS256 (single service):
        // options.TokenValidationParameters.IssuerSigningKey = 
        //     new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secret));

        options.Events = new JwtBearerEvents
        {
            OnAuthenticationFailed = context =>
            {
                if (context.Exception is SecurityTokenExpiredException)
                    context.Response.Headers.Append("Token-Expired", "true");
                return Task.CompletedTask;
            },
            // Support JWT from cookie (for web apps) in addition to header
            OnMessageReceived = context =>
            {
                context.Token = context.Request.Cookies["access_token"]
                    ?? context.Request.Headers.Authorization.ToString().Replace("Bearer ", "");
                return Task.CompletedTask;
            }
        };
    });

builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("AdminOnly", p => p.RequireRole("Admin"));
    options.AddPolicy("TenantAccess", p => 
        p.RequireClaim("tenant_id")
         .RequireAssertion(ctx => 
             ctx.User.HasClaim("tenant_id", ctx.Resource?.ToString() ?? "")));
    
    // Fallback policy - all endpoints require auth by default
    options.FallbackPolicy = new AuthorizationPolicyBuilder()
        .RequireAuthenticatedUser()
        .Build();
});`,
      },
      {
        title: "Token Generation Service",
        language: "csharp",
        description: "Issuing access + refresh tokens",
        code: `public class TokenService : ITokenService
{
    private readonly JwtSettings _settings;
    private readonly IRefreshTokenRepository _refreshTokenRepo;
    private readonly RsaSecurityKey _signingKey;

    public TokenService(IOptions<JwtSettings> settings, IRefreshTokenRepository repo)
    {
        _settings = settings.Value;
        _refreshTokenRepo = repo;
        
        // Load RSA private key for signing
        var rsa = RSA.Create();
        rsa.ImportFromPem(_settings.PrivateKeyPem);
        _signingKey = new RsaSecurityKey(rsa);
    }

    public async Task<TokenPair> GenerateTokenPairAsync(User user)
    {
        var accessToken = GenerateAccessToken(user);
        var refreshToken = await GenerateRefreshTokenAsync(user.Id);
        
        return new TokenPair(accessToken, refreshToken.Token, 
            DateTime.UtcNow.AddMinutes(_settings.AccessTokenExpiryMinutes));
    }

    private string GenerateAccessToken(User user)
    {
        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new Claim(JwtRegisteredClaimNames.Email, user.Email),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
            new Claim(JwtRegisteredClaimNames.Iat, 
                DateTimeOffset.UtcNow.ToUnixTimeSeconds().ToString()),
            new Claim("tenant_id", user.TenantId.ToString()),
            new Claim("name", user.FullName),
        }.Concat(user.Roles.Select(r => new Claim(ClaimTypes.Role, r)));

        var token = new JwtSecurityToken(
            issuer: _settings.Issuer,
            audience: _settings.Audience,
            claims: claims,
            notBefore: DateTime.UtcNow,
            expires: DateTime.UtcNow.AddMinutes(_settings.AccessTokenExpiryMinutes),
            signingCredentials: new SigningCredentials(_signingKey, SecurityAlgorithms.RsaSha256)
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    private async Task<RefreshToken> GenerateRefreshTokenAsync(Guid userId)
    {
        var token = new RefreshToken
        {
            Token = Convert.ToBase64String(RandomNumberGenerator.GetBytes(64)),
            UserId = userId,
            ExpiresAt = DateTime.UtcNow.AddDays(_settings.RefreshTokenExpiryDays),
            CreatedAt = DateTime.UtcNow,
        };
        
        await _refreshTokenRepo.AddAsync(token);
        return token;
    }

    public async Task<TokenPair?> RefreshAsync(string refreshToken)
    {
        var token = await _refreshTokenRepo.GetByTokenAsync(refreshToken);
        
        if (token is null || token.ExpiresAt < DateTime.UtcNow || token.RevokedAt != null)
            return null;

        // Rotate refresh token (one-time use)
        token.RevokedAt = DateTime.UtcNow;
        await _refreshTokenRepo.UpdateAsync(token);

        var user = await // ... load user
        return await GenerateTokenPairAsync(user!);
    }
}`,
      },
    ],
    commonMistakes: [
      "Storing tokens in localStorage — XSS can steal them. Store refresh tokens in HttpOnly cookies; keep access tokens in memory.",
      "Long-lived access tokens (hours/days) — if compromised, the attacker has access until expiry. Use 15-minute access tokens.",
      "Not validating the `aud` claim — an attacker could use a token issued for one API against another API on the same issuer.",
      "Putting sensitive data in JWT claims — claims are Base64 encoded, not encrypted. Anyone can read them.",
      "Symmetric key too short — for HMAC, use at least 32 random bytes. Don't use 'mysecret' or config strings.",
    ],
    interviewQuestions: [
      {
        question: "How would you implement token revocation without a database lookup on every request?",
        answer:
          "Keep access tokens short-lived (15 min) — the window for abuse is small. Use Redis for a revoked JTI blacklist: on logout, add the token's jti claim to a Redis set with TTL = token remaining lifetime. On each request, check if jti is in the blacklist (O(1) Redis lookup, much cheaper than DB). Alternatively, use opaque tokens + introspection endpoint for critical systems. Refresh token rotation (one-time use) prevents long-term replay attacks.",
        level: "advanced",
        tags: ["revocation", "JWT", "Redis", "security"],
      },
      {
        question: "What is the difference between Authentication and Authorization?",
        answer:
          "Authentication answers 'who are you?' — verifying identity via credentials, tokens, or certificates. Authorization answers 'what can you do?' — checking if the authenticated identity has permission for the requested operation. In ASP.NET Core, UseAuthentication() establishes the identity (sets HttpContext.User), then UseAuthorization() enforces policies. Authorization can be role-based (RequireRole), claims-based (RequireClaim), or policy-based (custom requirements via IAuthorizationRequirement + IAuthorizationHandler).",
        level: "intermediate",
        tags: ["authentication", "authorization", "claims", "roles"],
      },
    ],
    proTips: [
      "Use Microsoft.Identity.Web for Azure AD / Entra ID integration — it handles token validation, refresh, and consent flows automatically.",
      "Implement mutual TLS (mTLS) for service-to-service communication in addition to JWT — defense in depth for internal APIs.",
      "Use sealed classes for custom authorization requirements — prevents inheritance-based bypasses and makes intent clear.",
    ],
    relatedTopics: ["web-api", "middleware", "microservices"],
  },
  {
    id: "design-patterns",
    slug: "design-patterns",
    title: "Design Patterns",
    subtitle: "Gang of Four and modern .NET patterns",
    category: "patterns",
    difficulty: "advanced",
    icon: "Puzzle",
    color: "from-violet-500 to-purple-600",
    glowColor: "rgba(124, 58, 237, 0.4)",
    tags: ["GoF", "Repository", "CQRS", "Mediator", "Strategy", "Decorator"],
    estimatedReadTime: 20,
    definition:
      "Design patterns are reusable solutions to commonly occurring problems in software design. They are not specific algorithms but templates — proven approaches that improve code structure, flexibility, and maintainability. In .NET, patterns like Repository, CQRS, Mediator, and Strategy are especially common.",
    deepExplanation: `Design patterns are deeply misunderstood. Many developers pattern-match a problem to a pattern name and apply it mechanically. Senior developers understand the intent, the tradeoffs, and most importantly — when NOT to use a pattern.

**Creational Patterns** (object creation):
- **Factory Method/Abstract Factory**: Decouple client code from concrete classes. Used by DI containers, DbContext providers, Logger providers.
- **Builder**: Construct complex objects step-by-step. C# 9 record init-only props have partially replaced it.
- **Singleton**: One instance per application. Use the DI container instead of implementing your own — it handles thread safety and lifetime correctly.

**Structural Patterns** (class composition):
- **Decorator**: Add behavior to an existing object without modifying it. IMemoryCache wrapping IDistributedCache, logging decorators, caching decorators. Scrutor makes decorator registration trivial.
- **Repository**: Abstract data access behind an interface. Debate: with EF Core's DbSet, the Repository pattern is sometimes considered redundant — DbContext IS the unit of work. But Repository adds a testability seam and domain alignment.
- **Facade**: Simplify a complex subsystem. OrderService is a facade over repositories, payment, email, inventory.

**Behavioral Patterns** (communication between objects):
- **Strategy**: Define a family of algorithms, encapsulate each. Tax calculation, pricing strategies, notification channels.
- **Observer**: Publish-subscribe. Domain events are implemented as observers.
- **Chain of Responsibility**: Middleware is chain-of-responsibility.
- **Mediator (MediatR)**: Decouple request dispatching from handling. Commands, queries, and events dispatched through a mediator. Enables CQS separation cleanly.
- **Command**: Encapsulate a request as an object. Enables undo, logging, queueing. CQRS uses commands.`,
    realWorldExample: {
      scenario: "E-commerce platform using CQRS + MediatR",
      explanation:
        "Commands (CreateOrder, CancelOrder) and Queries (GetOrderById, ListOrders) are separate classes dispatched through MediatR. Command handlers write to SQL Server via EF Core. Query handlers use Dapper for fast, optimized reads. Pipeline behaviors (MediatR IPipelineBehavior) handle cross-cutting concerns: validation (FluentValidation), logging, transactions, and caching — without polluting handlers with infrastructure concerns.",
    },
    codeExamples: [
      {
        title: "CQRS with MediatR",
        language: "csharp",
        description: "Commands, Queries, and Pipeline Behaviors",
        code: `// Command
public record CreateOrderCommand(Guid CustomerId, List<OrderItemDto> Items) 
    : IRequest<Result<OrderDto>>;

// Command Handler
public class CreateOrderCommandHandler : IRequestHandler<CreateOrderCommand, Result<OrderDto>>
{
    private readonly IOrderRepository _repo;
    private readonly IInventoryService _inventory;

    public CreateOrderCommandHandler(IOrderRepository repo, IInventoryService inventory)
    {
        _repo = repo;
        _inventory = inventory;
    }

    public async Task<Result<OrderDto>> Handle(CreateOrderCommand cmd, CancellationToken ct)
    {
        // Validate inventory
        foreach (var item in cmd.Items)
        {
            if (!await _inventory.HasStockAsync(item.ProductId, item.Quantity, ct))
                return Result.Fail<OrderDto>($"Insufficient stock for product {item.ProductId}");
        }

        var order = Order.Create(cmd.CustomerId, cmd.Items.Select(i => i.ToDomain()));
        await _repo.AddAsync(order, ct);
        await _repo.SaveChangesAsync(ct);

        return Result.Ok(order.ToDto());
    }
}

// Query
public record GetOrderByIdQuery(Guid Id) : IRequest<OrderDto?>;

// Pipeline Behavior - Validation (runs before every command)
public class ValidationBehavior<TRequest, TResponse> 
    : IPipelineBehavior<TRequest, TResponse>
    where TRequest : IRequest<TResponse>
{
    private readonly IEnumerable<IValidator<TRequest>> _validators;

    public ValidationBehavior(IEnumerable<IValidator<TRequest>> validators)
        => _validators = validators;

    public async Task<TResponse> Handle(
        TRequest request, 
        RequestHandlerDelegate<TResponse> next, 
        CancellationToken ct)
    {
        var context = new ValidationContext<TRequest>(request);
        var failures = _validators
            .Select(v => v.Validate(context))
            .SelectMany(r => r.Errors)
            .Where(f => f != null)
            .ToList();

        if (failures.Any())
            throw new ValidationException(failures);

        return await next(); // Proceed to handler
    }
}`,
      },
      {
        title: "Decorator Pattern for Caching",
        language: "csharp",
        description: "Adding caching to a repository without modifying it",
        code: `// Original repository
public class ProductRepository : IProductRepository
{
    private readonly AppDbContext _context;
    
    public async Task<ProductDto?> GetByIdAsync(Guid id)
        => await _context.Products.AsNoTracking()
            .Where(p => p.Id == id)
            .Select(p => new ProductDto(p.Id, p.Name, p.Price))
            .FirstOrDefaultAsync();
}

// Caching decorator — wraps the original, adds caching
public class CachedProductRepository : IProductRepository
{
    private readonly IProductRepository _inner; // The real repository
    private readonly IMemoryCache _cache;
    private readonly TimeSpan _cacheDuration = TimeSpan.FromMinutes(10);

    public CachedProductRepository(IProductRepository inner, IMemoryCache cache)
    {
        _inner = inner;
        _cache = cache;
    }

    public async Task<ProductDto?> GetByIdAsync(Guid id)
    {
        var cacheKey = $"product:{id}";
        
        if (_cache.TryGetValue(cacheKey, out ProductDto? cached))
            return cached;

        var product = await _inner.GetByIdAsync(id); // Delegate to real repo
        
        if (product is not null)
            _cache.Set(cacheKey, product, _cacheDuration);

        return product;
    }
}

// Registration with Scrutor (decorator)
builder.Services.AddScoped<IProductRepository, ProductRepository>();
builder.Services.Decorate<IProductRepository, CachedProductRepository>();
// Now: IProductRepository resolves to CachedProductRepository wrapping ProductRepository`,
      },
    ],
    commonMistakes: [
      "Over-engineering with patterns — applying patterns to simple CRUD operations creates unnecessary complexity. Patterns solve specific problems; don't apply them unless the problem exists.",
      "Anemic domain model — entities with no behavior, just properties. All logic in services. This defeats the purpose of OOP and makes business rules impossible to enforce.",
      "Repository that just wraps DbSet — if your IProductRepository has Add/Update/Delete/GetById that map 1:1 to EF operations, you've added abstraction without value.",
      "MediatR for everything — using MediatR for simple in-process calls adds indirection overhead. It's valuable for complex pipelines and CQRS, not for every service call.",
    ],
    interviewQuestions: [
      {
        question: "When would you use the Repository pattern with EF Core?",
        answer:
          "The debate is real. Arguments FOR: repositories provide a testability seam (mock IRepository in unit tests), hide query complexity, align with domain terminology, and decouple from EF specifics. Arguments AGAINST: EF's DbContext is already a Unit of Work + Repository combo; testing against in-memory DB or SQLite is viable. My position: use repositories for rich domain models with complex queries; skip them for simple CRUD apps. If you use them, avoid generic repositories that just mirror CRUD — repositories should speak your domain language.",
        level: "advanced",
        tags: ["repository", "EF Core", "unit of work"],
      },
      {
        question: "Explain the Strategy pattern and give a real-world C# example.",
        answer:
          "Strategy encapsulates a family of algorithms behind a common interface, making them interchangeable. Example: tax calculation — TaxStrategy interface with Calculate(decimal amount, string country) method. Implementations: USTaxStrategy, EUTaxStrategy, UKVATStrategy. OrderService is injected with ITaxStrategy determined by customer's country. To add a new tax region, create a new class — no changes to OrderService (Open/Closed Principle). In .NET, IEnumerable<IStrategy> injection + factory selection is the idiomatic approach.",
        level: "intermediate",
        tags: ["strategy", "OCP", "SOLID"],
      },
    ],
    proTips: [
      "Domain Events are a powerful pattern: instead of calling services from aggregate methods, raise domain events from aggregates. Handlers (registered as observers) react — decoupled from the domain logic.",
      "Pipeline Behaviors in MediatR are the .NET equivalent of AOP — you get cross-cutting concerns (logging, validation, caching, transactions) in one place, applied consistently to all handlers.",
      "Prefer the Result pattern (Result<T, Error>) over exceptions for expected failure cases — it makes error handling explicit, composable, and doesn't abuse the exception mechanism for control flow.",
    ],
    relatedTopics: ["dependency-injection", "oop-concepts", "async-await"],
  },
  {
    id: "performance-optimization",
    slug: "performance-optimization",
    title: "Performance Optimization",
    subtitle: "Writing high-performance .NET code at scale",
    category: "performance",
    difficulty: "expert",
    icon: "Gauge",
    color: "from-orange-500 to-red-500",
    glowColor: "rgba(249, 115, 22, 0.4)",
    tags: ["Performance", "Memory", "GC", "Span", "Benchmarking", "Caching"],
    estimatedReadTime: 18,
    definition:
      "Performance optimization in .NET encompasses reducing allocations (GC pressure), improving throughput (thread utilization), minimizing latency (hot path optimization), and efficient resource usage. Modern .NET is extremely performant when used correctly — and easy to misuse.",
    deepExplanation: `Performance optimization is a discipline that starts with measurement, not guesswork. The mantra: 'Profile first, optimize second.'

**Memory allocation and GC pressure** are the most common .NET performance issues. The GC is generational: Gen0 is cheap (collected frequently, fast), Gen2 is expensive (full GC, causes pauses). The goal is to keep objects in Gen0 or avoid heap allocation entirely.

**Span<T> and Memory<T>**: These are the foundation of high-performance .NET. Span<T> is a stack-allocated view over contiguous memory (array, stack memory, unmanaged memory) — zero allocation slicing. Instead of string.Substring() (allocates a new string), use AsSpan().Slice(). Instead of byte[] copies, pass spans. The entire .NET I/O pipeline uses Span<T>.

**Value types vs reference types**: Structs live on the stack (if local) or inline in arrays — no heap allocation, no GC overhead. But structs have copying semantics. Readonly structs avoid defensive copies. ref struct (like Span<T>) can only live on the stack — they can't be boxed or escape to the heap.

**Object pooling**: For expensive, frequently-created objects, pooling reuses instances instead of GC-ing them. ArrayPool<T>.Shared provides pooled byte arrays. ObjectPool<T> from Microsoft.Extensions.ObjectPool. MemoryPool<T> for managed memory.

**SIMD and Vector**: System.Numerics.Vector<T> enables hardware SIMD instructions — process 4 (float) or 8 (short) values per CPU instruction. Used in cryptography, image processing, ML.

**BenchmarkDotNet** is the gold standard for measuring performance. It handles warm-up, multiple iterations, statistical analysis, and memory diagnostics. Always benchmark before claiming an optimization works.`,
    realWorldExample: {
      scenario: "High-throughput log parsing service processing 100GB/day",
      explanation:
        "Original implementation: read lines as strings, split by comma, create List<string[]>. After optimization: use PipeReader for streaming, Span<byte> for parsing without string allocations, ArrayPool<byte> to avoid per-line allocations, parallel processing with Channels. Result: 10x throughput improvement, 80% reduction in allocations, no Gen2 GC pauses.",
    },
    codeExamples: [
      {
        title: "Span<T> and Zero-Allocation Parsing",
        language: "csharp",
        description: "Parse without heap allocations using Span",
        code: `// BEFORE: String-heavy, many allocations
public static List<string> ParseCsvRow_Slow(string line)
{
    return line.Split(',').ToList(); // Multiple string allocations
}

// AFTER: Zero-allocation span-based parsing
public static int ParseCsvRow_Fast(ReadOnlySpan<char> line, Span<Range> columnRanges)
{
    int count = 0;
    int start = 0;
    
    for (int i = 0; i < line.Length && count < columnRanges.Length; i++)
    {
        if (line[i] == ',')
        {
            columnRanges[count++] = new Range(start, i);
            start = i + 1;
        }
    }
    
    if (count < columnRanges.Length)
        columnRanges[count++] = new Range(start, line.Length);
    
    return count;
}

// Usage: no string allocations
ReadOnlySpan<char> line = "Alice,30,Engineer,100000";
Span<Range> ranges = stackalloc Range[10]; // Stack-allocated!
int columns = ParseCsvRow_Fast(line, ranges);

for (int i = 0; i < columns; i++)
{
    var column = line[ranges[i]]; // ReadOnlySpan<char> - no allocation
    ProcessColumn(column); // Work with span directly
}

// Span for number parsing
ReadOnlySpan<char> numStr = "12345";
if (int.TryParse(numStr, out int value)) // No string allocation
    Console.WriteLine(value);`,
      },
      {
        title: "ArrayPool and Object Pooling",
        language: "csharp",
        description: "Reusing buffers to reduce GC pressure",
        code: `// BEFORE: Allocating new arrays for every operation
public async Task<byte[]> CompressAsync(Stream input)
{
    using var output = new MemoryStream();
    var buffer = new byte[65536]; // New allocation every call!
    
    int bytesRead;
    while ((bytesRead = await input.ReadAsync(buffer)) > 0)
    {
        await output.WriteAsync(buffer.AsMemory(0, bytesRead));
    }
    return output.ToArray();
}

// AFTER: Pool buffers to avoid allocations
public async Task<byte[]> CompressAsync_Pooled(Stream input)
{
    byte[] buffer = ArrayPool<byte>.Shared.Rent(65536); // Get from pool
    try
    {
        using var output = new MemoryStream();
        
        int bytesRead;
        while ((bytesRead = await input.ReadAsync(buffer.AsMemory())) > 0)
        {
            await output.WriteAsync(buffer.AsMemory(0, bytesRead));
        }
        return output.ToArray();
    }
    finally
    {
        ArrayPool<byte>.Shared.Return(buffer); // Always return!
    }
}

// Object pool for expensive objects (e.g., StringBuilder)
public class StringBuilderPool
{
    private readonly ObjectPool<StringBuilder> _pool = 
        new DefaultObjectPoolProvider().CreateStringBuilderPool();

    public string Process(IEnumerable<string> parts)
    {
        var sb = _pool.Get();
        try
        {
            foreach (var part in parts)
                sb.Append(part);
            return sb.ToString();
        }
        finally
        {
            _pool.Return(sb); // Clears and returns to pool
        }
    }
}`,
      },
    ],
    commonMistakes: [
      "Optimizing without profiling — 'premature optimization is the root of all evil'. Measure with a profiler (dotnet-trace, PerfView, JetBrains dotMemory) before optimizing.",
      "Boxing value types — casting int to object, using non-generic collections (ArrayList, Hashtable) boxes every value. Use generic collections.",
      "LINQ on hot paths — LINQ has allocation overhead (enumerator, closures). For extremely hot paths, manual loops can be 3-5x faster.",
      "Capturing variables in lambdas/closures — closures allocate an object on the heap. Use static lambdas when no capture needed.",
      "Forgetting to return ArrayPool buffers — memory leak. Always use try/finally or wrap in a rental struct.",
    ],
    interviewQuestions: [
      {
        question: "How does the .NET Garbage Collector work and how do you reduce pressure on it?",
        answer:
          "The GC is generational: Gen0 (short-lived), Gen1 (medium), Gen2 (long-lived, including LOH for objects >85KB). Most objects should die in Gen0 — cheap collection. Gen2 collection is a full GC and causes pauses. Reduce pressure: (1) Avoid unnecessary allocations — use Span<T>, value types, string interning. (2) Pool expensive objects — ArrayPool, ObjectPool. (3) Use structs for small, short-lived data. (4) Avoid finalizers (use IDisposable instead). (5) Be aware of LOH fragmentation for large arrays.",
        level: "advanced",
        tags: ["GC", "memory", "generational"],
      },
      {
        question: "What is the difference between Span<T> and Memory<T>?",
        answer:
          "Span<T> is a ref struct — it can only live on the stack. It can't be a field in a class, captured by lambda, or used across await points. Memory<T> is a regular struct that can be stored on the heap, passed across async methods, and stored as fields. Span<T> has zero overhead (pure stack access). Memory<T> wraps Span<T> with the capability to cross async boundaries. The pattern: take Span<T> in synchronous APIs, Memory<T> in async APIs. Both avoid copying the underlying data.",
        level: "expert",
        tags: ["Span", "Memory", "stack", "ref struct"],
      },
    ],
    proTips: [
      "Use BenchmarkDotNet with [MemoryDiagnoser] to see allocations per operation — often more revealing than raw performance numbers.",
      "frozen collections (FrozenDictionary<K,V>, FrozenSet<T> in .NET 8+) are highly optimized immutable collections — 2-3x faster lookup than Dictionary for read-heavy scenarios.",
      "Use [SkipLocalsInit] attribute on hot methods to skip zeroing local variable memory — small but measurable gain in tight loops.",
    ],
    relatedTopics: ["async-await", "linq", "entity-framework"],
  },
  {
    id: "microservices",
    slug: "microservices",
    title: "Microservices",
    subtitle: "Distributed systems patterns with .NET",
    category: "architecture",
    difficulty: "expert",
    icon: "Network",
    color: "from-teal-500 to-cyan-600",
    glowColor: "rgba(20, 184, 166, 0.4)",
    tags: ["Microservices", "gRPC", "Event-Driven", "Docker", "Service Discovery", "Resilience"],
    estimatedReadTime: 20,
    definition:
      "Microservices architecture decomposes an application into small, independently deployable services that communicate over networks. .NET excels at microservices with ASP.NET Core's minimal footprint, Docker support, gRPC for high-performance inter-service communication, and libraries like Polly for resilience.",
    deepExplanation: `Microservices are not a silver bullet — they solve organizational and scale problems at the cost of distributed system complexity. Understanding this tradeoff is what separates architects from developers who blindly follow trends.

**When microservices make sense**: Large teams (Conway's Law — your system mirrors your org structure), independent deployability requirements, different scaling needs per component, polyglot technology requirements.

**Communication patterns**:
- **Synchronous (HTTP/gRPC)**: Direct calls. Simple but creates temporal coupling — if Service B is down, Service A fails. gRPC is preferred for internal: binary protocol, 5-10x faster than JSON REST, contract-first (Protobuf), bidirectional streaming.
- **Asynchronous (Message Bus)**: RabbitMQ, Azure Service Bus, Kafka. Services publish events; other services consume them when ready. Temporal decoupling, higher resilience, natural audit trail. Complexity: eventual consistency, message ordering, deduplication.

**Resilience patterns** (Polly):
- **Retry**: Retry transient failures with exponential backoff + jitter
- **Circuit Breaker**: After N failures, open the circuit and fail fast — don't hammer a failing service
- **Timeout**: Every downstream call must have a timeout
- **Bulkhead**: Isolate failures — separate thread pools per downstream service
- **Fallback**: Degrade gracefully when a service is unavailable

**Distributed transactions — the hardest problem**: You can't use DB transactions across services. Patterns:
- **Saga**: Sequence of local transactions with compensating transactions on failure
- **Outbox pattern**: Write events to an outbox table in the same DB transaction as domain changes; a relay publishes them to the message bus

**Service discovery**: Kubernetes DNS, Consul, or Azure Service Fabric. Never hardcode service URLs.`,
    realWorldExample: {
      scenario: "Food delivery platform with Order, Inventory, Payment, and Notification services",
      explanation:
        "When an order is placed, the Order service saves it and publishes an OrderPlaced event to RabbitMQ. The Inventory service decrements stock and publishes InventoryReserved. The Payment service processes payment and publishes PaymentProcessed. The Notification service sends confirmations. If payment fails, a compensating saga rolls back inventory. Each service has its own DB — no shared state. Polly policies on every gRPC call ensure transient failures don't cascade.",
    },
    codeExamples: [
      {
        title: "Resilience with Polly (.NET 8+)",
        language: "csharp",
        description: "Retry, circuit breaker, and timeout in a pipeline",
        code: `// Register resilient HTTP client
builder.Services.AddHttpClient<IInventoryClient, InventoryClient>(client =>
{
    client.BaseAddress = new Uri(builder.Configuration["Services:Inventory"]);
    client.Timeout = TimeSpan.FromSeconds(10);
})
.AddResilienceHandler("inventory-pipeline", pipelineBuilder =>
{
    // Timeout per attempt
    pipelineBuilder.AddTimeout(TimeSpan.FromSeconds(5));
    
    // Retry with exponential backoff + jitter (prevents thundering herd)
    pipelineBuilder.AddRetry(new HttpRetryStrategyOptions
    {
        MaxRetryAttempts = 3,
        BackoffType = DelayBackoffType.Exponential,
        UseJitter = true,
        Delay = TimeSpan.FromMilliseconds(500),
        ShouldHandle = new PredicateBuilder<HttpResponseMessage>()
            .Handle<HttpRequestException>()
            .HandleResult(r => r.StatusCode is 
                HttpStatusCode.ServiceUnavailable or HttpStatusCode.TooManyRequests),
    });
    
    // Circuit breaker: open after 50% failure rate
    pipelineBuilder.AddCircuitBreaker(new HttpCircuitBreakerStrategyOptions
    {
        FailureRatio = 0.5,
        SamplingDuration = TimeSpan.FromSeconds(10),
        MinimumThroughput = 10,
        BreakDuration = TimeSpan.FromSeconds(30),
        OnOpened = args =>
        {
            logger.LogWarning("Circuit to Inventory service OPENED");
            return ValueTask.CompletedTask;
        }
    });
});`,
      },
      {
        title: "Outbox Pattern for Reliable Events",
        language: "csharp",
        description: "Ensuring domain events are published reliably",
        code: `// Outbox: write event + domain change in same DB transaction
public class OrderService
{
    private readonly AppDbContext _context;

    public async Task CreateOrderAsync(CreateOrderCommand cmd, CancellationToken ct)
    {
        var order = Order.Create(cmd.CustomerId, cmd.Items);

        // Both in same DB transaction — atomicity!
        _context.Orders.Add(order);
        _context.OutboxMessages.Add(new OutboxMessage
        {
            Id = Guid.NewGuid(),
            EventType = nameof(OrderCreatedEvent),
            Payload = JsonSerializer.Serialize(new OrderCreatedEvent(order.Id, order.CustomerId)),
            CreatedAt = DateTime.UtcNow,
            ProcessedAt = null
        });

        await _context.SaveChangesAsync(ct); // Single transaction
        // Even if the message bus goes down here, the outbox has the event
    }
}

// Background relay: polls outbox and publishes to message bus
public class OutboxRelayService : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            await using var scope = _serviceScopeFactory.CreateAsyncScope();
            var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            var bus = scope.ServiceProvider.GetRequiredService<IMessageBus>();

            var pending = await context.OutboxMessages
                .Where(m => m.ProcessedAt == null)
                .OrderBy(m => m.CreatedAt)
                .Take(10)
                .ToListAsync(stoppingToken);

            foreach (var message in pending)
            {
                await bus.PublishAsync(message.EventType, message.Payload, stoppingToken);
                message.ProcessedAt = DateTime.UtcNow;
            }

            await context.SaveChangesAsync(stoppingToken);
            await Task.Delay(TimeSpan.FromSeconds(5), stoppingToken);
        }
    }
}`,
      },
    ],
    commonMistakes: [
      "Microservices for small teams — the operational overhead (Docker, Kubernetes, distributed tracing, service mesh) requires DevOps maturity. Start monolithic, extract services when you have proven need.",
      "Synchronous calls between ALL services — creates distributed monolith. Chains of sync calls amplify latency and create cascading failures. Use async messaging for non-critical paths.",
      "Shared database between services — defeats the purpose of microservices. Each service must own its data.",
      "Missing distributed tracing — without correlation IDs and OpenTelemetry, debugging across services is nearly impossible.",
      "No API gateway — clients calling multiple services directly couples them to your internal architecture. Gateway handles routing, auth, rate limiting, and circuit breaking.",
    ],
    interviewQuestions: [
      {
        question: "How do you handle distributed transactions in microservices?",
        answer:
          "Avoid distributed transactions (2PC) — they require all services to be available simultaneously and are slow. Use Saga pattern: each step is a local transaction with a compensating transaction. Orchestration saga: a coordinator tells each service what to do. Choreography saga: services react to events and publish their own. The Outbox pattern ensures local DB writes and event publishing are atomic. Design for eventual consistency — most business processes don't require immediate consistency.",
        level: "expert",
        tags: ["saga", "distributed transactions", "consistency"],
      },
      {
        question: "What is the Circuit Breaker pattern and when does it open?",
        answer:
          "Circuit breaker prevents cascading failures. States: Closed (normal, requests flow), Open (fast-fail, no requests sent to downstream), Half-Open (test requests to check recovery). Opens when failure rate exceeds threshold in a time window. In Polly, configure: failure ratio (e.g., 50%), sampling duration, minimum throughput, break duration. Critical: pair circuit breaker with fallback — return cached data, default response, or meaningful error when circuit is open.",
        level: "advanced",
        tags: ["circuit breaker", "Polly", "resilience"],
      },
    ],
    proTips: [
      "OpenTelemetry is the standard for distributed tracing in .NET — add ActivitySource in your services, export to Jaeger or Zipkin, and correlate logs with trace IDs automatically.",
      "Use gRPC for internal service communication: Protobuf is 5-10x more compact than JSON, strongly typed contracts prevent runtime surprises, and bidirectional streaming enables push patterns.",
      "Health checks (app.MapHealthChecks()) are table stakes for Kubernetes — implement /health/live (process alive) and /health/ready (dependencies up) separately.",
    ],
    relatedTopics: ["async-await", "jwt-authentication", "performance-optimization"],
  },
];

export const getCategoryLabel = (category: string): string => {
  const labels: Record<string, string> = {
    fundamentals: "Fundamentals",
    architecture: "Architecture",
    "data-access": "Data Access",
    "web-api": "Web API",
    security: "Security",
    performance: "Performance",
    patterns: "Design Patterns",
    async: "Async Programming",
    testing: "Testing",
    cloud: "Cloud & DevOps",
  };
  return labels[category] ?? category;
};

export const getDifficultyColor = (difficulty: string): string => {
  const colors: Record<string, string> = {
    beginner: "text-green-400 bg-green-400/10 border-green-400/20",
    intermediate: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    advanced: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    expert: "text-red-400 bg-red-400/10 border-red-400/20",
  };
  return colors[difficulty] ?? "text-gray-400 bg-gray-400/10 border-gray-400/20";
};

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    fundamentals: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    architecture: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    "data-access": "text-green-400 bg-green-400/10 border-green-400/20",
    "web-api": "text-indigo-400 bg-indigo-400/10 border-indigo-400/20",
    security: "text-red-400 bg-red-400/10 border-red-400/20",
    performance: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    patterns: "text-violet-400 bg-violet-400/10 border-violet-400/20",
    async: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    testing: "text-teal-400 bg-teal-400/10 border-teal-400/20",
    cloud: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  };
  return colors[category] ?? "text-gray-400 bg-gray-400/10 border-gray-400/20";
};
