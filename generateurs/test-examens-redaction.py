"""Vérification indépendante des valeurs et identités des 17 exercices.
Les hypothèses, raisonnements, rédaction et programme nécessitent en plus
la relecture humaine. Dépendance facultative : sympy."""
from fractions import Fraction as F
import sympy as sp
from math import comb
x = sp.symbols("x", real=True)
n = sp.symbols("n", integer=True, nonnegative=True)
R = sp.Rational
# 3e : rectangle, Thalès, offres, probabilités.
assert set(sp.solve(x*(x+4)-45,x)) == {-9,5}
assert sp.expand((x-5)*(x+9)) == x*x+4*x-45
assert 5*(5+4)==45
assert 8**2+15**2==17**2
assert F(6,8)*15==F(45,4) and F(6,8)*17==F(51,4)
assert F(6)*F(45,4)/2==F(135,4)
assert sp.solve((4*x+5)-(2*x+17),x)==[6]
assert 4*6+5==2*6+17==29
assert (4*9+5,2*9+17)==(41,35)
assert F(6,24)==F(1,4)
assert F(6,24)**2==F(1,16) and 1-F(18,24)**2==F(7,16)
# 1re spécialité : second degré, suites, dérivée, probabilités.
f=-x*x+10*x-16
assert sp.expand(-(x-2)*(x-8))==f
assert set(sp.solve(f,x))=={2,8}
assert sp.solve_univariate_inequality(f>0,x,relational=False)==sp.Interval.open(2,8)
assert sp.expand(-(x-5)**2+9)==f and f.subs(x,5)==9
assert 200+40*2==280 and 200*F(6,5)**2==288
f=x**3-3*x**2+2
assert sp.diff(f,x)==3*x*x-6*x
assert [f.subs(x,i) for i in [0,2,4]]==[2,-2,18]
assert f.subs(x,1)==0 and sp.diff(f,x).subs(x,1)==-3
pa=F(2,5); pr_a=F(3,4);pr_b=F(1,2)
assert pa*pr_a==F(3,10) and (1-pa)*pr_b==F(3,10)
pr=pa*pr_a+(1-pa)*pr_b
assert pr==F(3,5) and pa*pr_a/pr==F(1,2)!=pa
# 1re sans spécialité.
assert 100*F(11,10)==110 and 100*F(11,10)**2==121
assert 110<=120<121
assert (50-40,30-15,40+15,10+15)==(10,15,55,25)
assert F(55,80)==F(11,16) and F(40,50)==F(4,5) and F(15,55)==F(3,11)
g=-(x-2)*(x-6)
assert g.subs(x,0)==-12 and g.subs(x,4)==4
assert set(sp.solve(g,x))=={2,6}
assert sp.solve_univariate_inequality(g>0,x,relational=False)==sp.Interval.open(2,6)
points=[(1,9),(3,15),(5,17),(7,23)]
g1=tuple(F(sum(p[i] for p in points[:2]),2) for i in (0,1))
g2=tuple(F(sum(p[i] for p in points[2:]),2) for i in (0,1))
assert g1==(2,12) and g2==(6,20)
a=(g2[1]-g1[1])/(g2[0]-g1[0]); b=g1[1]-a*g1[0]
assert (a,b,a*8+b)==(2,8,24)
# Terminale : suites, analyse, binomiale, plan, intégrale.
u=6-4*R(1,2)**n
assert u.subs(n,0)==2 and sp.simplify(u.subs(n,n+1)-R(1,2)*u-3)==0
assert sp.simplify(u.subs(n,n+1)-u-2*R(1,2)**n)==0
assert sp.limit(u,n,sp.oo)==6
f=x*sp.exp(-x)
assert sp.simplify(sp.diff(f,x)-(1-x)*sp.exp(-x))==0
assert sp.simplify(sp.diff(f,x,2)-(x-2)*sp.exp(-x))==0
assert f.subs(x,0)==0 and f.subs(x,1)==sp.exp(-1) and sp.limit(f,x,sp.oo)==0
assert comb(5,2)*F(1,4)**2*F(3,4)**3==F(135,512)
assert 1-F(3,4)**5==F(781,1024) and 5*F(1,4)==F(5,4)
A=sp.Matrix([1,0,2]);B=sp.Matrix([3,1,1]);C=sp.Matrix([0,2,2]);D=sp.Matrix([3,1,7])
AB=B-A;AC=C-A;AD=D-A
assert AB.dot(AC)==0 and AB.cross(AC)==AD and AD.dot(AB)==AD.dot(AC)==0
assert AD.dot(A)==12 and AD.norm()==sp.sqrt(30)
delta=2*x-x*x
assert sp.expand(delta-x*(2-x))==0
area=sp.integrate(delta,(x,0,2))
assert area==R(4,3) and area/2==R(2,3)
print("17 exercices : valeurs numériques et identités symboliques vérifiées.")
