<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "$lib/components/ui/card";
	import { Input } from "$lib/components/ui/input";
	import { Label } from "$lib/components/ui/label";
	import { Badge } from "$lib/components/ui/badge";
	import { Separator } from "$lib/components/ui/separator";
	import { Alert, AlertDescription } from "$lib/components/ui/alert";
	import { Tabs, TabsContent, TabsList, TabsTrigger } from "$lib/components/ui/tabs";
	import { Plus, Minus, RotateCcw, Sparkles, Code2, Palette } from "lucide-svelte";
	import ThemeToggle from "$lib/components/ThemeToggle.svelte";

	let count = 0;
	let name = "";
	let showAlert = false;

	function increment() {
		count += 1;
	}

	function decrement() {
		count -= 1;
	}

	function reset() {
		count = 0;
	}

	function handleSubmit() {
		if (name.trim()) {
			showAlert = true;
			setTimeout(() => {
				showAlert = false;
			}, 3000);
		}
	}
</script>

<svelte:head>
	<title>Hello World App - shadcn/ui Demo</title>
	<meta name="description" content="A badass SvelteKit boilerplate with shadcn/ui components" />
</svelte:head>

<div class="min-h-screen bg-background p-4">
	<div class="container mx-auto max-w-4xl">
		<!-- Header -->
		<div class="text-center py-8">
			<div class="flex items-center justify-center gap-2 mb-4 relative">
				<Sparkles class="h-8 w-8 text-primary" />
				<h1 class="text-4xl font-bold">Hello World!</h1>
				<Sparkles class="h-8 w-8 text-primary" />
				<div class="absolute top-0 right-0">
					<ThemeToggle />
				</div>
			</div>
			<p class="text-muted-foreground text-lg mb-4">
				Welcome to your badass SvelteKit boilerplate with shadcn/ui
			</p>
			<div class="flex items-center justify-center gap-2 flex-wrap">
				<Badge variant="secondary">
					<Code2 class="h-3 w-3 mr-1" />
					SvelteKit
				</Badge>
				<Badge variant="secondary">
					<Palette class="h-3 w-3 mr-1" />
					shadcn/ui
				</Badge>
				<Badge variant="outline">Tailwind CSS</Badge>
				<Badge variant="outline">TypeScript</Badge>
			</div>
		</div>

		{#if showAlert}
			<Alert class="mb-6">
				<Sparkles class="h-4 w-4" />
				<AlertDescription>
					Welcome aboard, {name}! Ready to build something legendary?
				</AlertDescription>
			</Alert>
		{/if}

		<!-- Main Content -->
		<Tabs value="demo" class="w-full">
			<TabsList class="grid w-full grid-cols-3">
				<TabsTrigger value="demo">Interactive Demo</TabsTrigger>
				<TabsTrigger value="components">Components</TabsTrigger>
				<TabsTrigger value="info">Project Info</TabsTrigger>
			</TabsList>

			<TabsContent value="demo" class="space-y-6">
				<div class="grid gap-6 md:grid-cols-2">
					<!-- Counter Card -->
					<Card>
						<CardHeader>
							<CardTitle>Counter Demo</CardTitle>
							<CardDescription>
								Test out the interactive counter with beautiful shadcn/ui buttons
							</CardDescription>
						</CardHeader>
						<CardContent class="space-y-4">
							<div class="text-6xl font-bold text-center text-primary">
								{count}
							</div>
							<div class="flex gap-2 justify-center">
								<Button variant="destructive" size="sm" onclick={decrement}>
									<Minus class="h-4 w-4" />
								</Button>
								<Button variant="outline" size="sm" onclick={reset}>
									<RotateCcw class="h-4 w-4" />
								</Button>
								<Button variant="default" size="sm" onclick={increment}>
									<Plus class="h-4 w-4" />
								</Button>
							</div>
						</CardContent>
					</Card>

					<!-- Form Card -->
					<Card>
						<CardHeader>
							<CardTitle>Welcome Form</CardTitle>
							<CardDescription>
								Enter your name to get a badass welcome message
							</CardDescription>
						</CardHeader>
						<CardContent class="space-y-4">
							<div class="space-y-2">
								<Label for="name">Your Name</Label>
								<Input 
									id="name" 
									bind:value={name} 
									placeholder="Enter your name..." 
									onkeydown={(e) => e.key === 'Enter' && handleSubmit()}
								/>
							</div>
							<Button onclick={handleSubmit} class="w-full" disabled={!name.trim()}>
								<Sparkles class="h-4 w-4 mr-2" />
								Say Hello!
							</Button>
						</CardContent>
					</Card>
				</div>
			</TabsContent>

			<TabsContent value="components" class="space-y-6">
				<Card>
					<CardHeader>
						<CardTitle>Available Components</CardTitle>
						<CardDescription>
							Here are the shadcn/ui components ready for your next project
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
							<div class="space-y-2">
								<h4 class="font-semibold">Form Components</h4>
								<div class="flex flex-wrap gap-1">
									<Badge variant="outline">Button</Badge>
									<Badge variant="outline">Input</Badge>
									<Badge variant="outline">Label</Badge>
								</div>
							</div>
							<div class="space-y-2">
								<h4 class="font-semibold">Layout</h4>
								<div class="flex flex-wrap gap-1">
									<Badge variant="outline">Card</Badge>
									<Badge variant="outline">Separator</Badge>
									<Badge variant="outline">Tabs</Badge>
								</div>
							</div>
							<div class="space-y-2">
								<h4 class="font-semibold">Feedback</h4>
								<div class="flex flex-wrap gap-1">
									<Badge variant="outline">Alert</Badge>
									<Badge variant="outline">Badge</Badge>
								</div>
							</div>
						</div>
						<Separator class="my-4" />
						<p class="text-sm text-muted-foreground">
							Add more components with: <code class="bg-muted px-1 py-0.5 rounded">bunx shadcn-svelte@latest add [component]</code>
						</p>
					</CardContent>
				</Card>
			</TabsContent>

			<TabsContent value="info" class="space-y-6">
				<Card>
					<CardHeader>
						<CardTitle>Project Setup</CardTitle>
						<CardDescription>
							Your clean boilerplate is ready for digital sovereignty
						</CardDescription>
					</CardHeader>
					<CardContent class="space-y-4">
						<div class="space-y-2">
							<h4 class="font-semibold">Tech Stack</h4>
							<ul class="text-sm text-muted-foreground space-y-1">
								<li>• <strong>SvelteKit</strong> - The badass web framework</li>
								<li>• <strong>shadcn/ui</strong> - Beautiful, accessible components</li>
								<li>• <strong>Tailwind CSS</strong> - Utility-first styling</li>
								<li>• <strong>TypeScript</strong> - Type safety</li>
								<li>• <strong>Bun</strong> - Lightning-fast package manager</li>
							</ul>
						</div>
						<Separator />
						<div class="space-y-2">
							<h4 class="font-semibold">Getting Started</h4>
							<div class="text-sm text-muted-foreground space-y-1">
								<p>1. Edit <code class="bg-muted px-1 py-0.5 rounded">src/routes/+page.svelte</code></p>
								<p>2. Add components with <code class="bg-muted px-1 py-0.5 rounded">bunx shadcn-svelte@latest add</code></p>
								<p>3. Build something legendary!</p>
							</div>
						</div>
					</CardContent>
				</Card>
			</TabsContent>
		</Tabs>
	</div>
</div>
